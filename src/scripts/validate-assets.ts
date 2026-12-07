import fs from 'node:fs/promises';
import path from 'node:path';
import { achievements } from '../data/achievements.js';
import { interestDomains } from '../data/interests.js';
import { profile } from '../data/profile.js';
import { additionalProjects, selectedProjects } from '../data/projects.js';
import { colorPalettes, THEME_MODES } from '../design/themes.js';
import { typography } from '../design/typography.js';
import { getProjectCardDimensions } from '../utils/layout.js';
import { contrastRatio } from '../utils/svg.js';
import { estimateTextWidth, wrapText } from '../utils/textWrap.js';

const ROOT_DIR = path.resolve(import.meta.dirname, '../..');

export interface ValidationReport {
  checkedAssets: number;
  totalBytes: number;
  errors: string[];
  warnings: string[];
}

function validateSvgXmlStructure(content: string, filePath: string, errors: string[]): void {
  if (!content.startsWith('<svg ') || !content.trim().endsWith('</svg>')) {
    errors.push(`${filePath}: Missing root <svg>...</svg> envelope.`);
  }
  if (!content.includes('xmlns="http://www.w3.org/2000/svg"')) {
    errors.push(`${filePath}: Missing SVG xmlns attribute.`);
  }
  if (!/viewBox="0 0 \d+(\.\d+)? \d+(\.\d+)?"/.test(content)) {
    errors.push(`${filePath}: Missing numeric viewBox attribute.`);
  }
  if (!content.includes('<title') && !content.includes('aria-label=')) {
    errors.push(`${filePath}: Missing accessibility <title> or aria-label.`);
  }

  const contentWithoutXmlns = content.replace(/xmlns="http:\/\/www\.w3\.org\/2000\/svg"/g, '');

  const forbiddenPatterns: Array<[RegExp, string]> = [
    [/<script\b/i, '<script>'],
    [/<foreignObject\b/i, '<foreignObject>'],
    [/\bon[a-z]+\s*=/i, 'inline event handler'],
    [/javascript:/i, 'javascript: URI'],
    [/@font-face|fonts\.googleapis|https?:\/\//i, 'external resource URL'],
  ];

  for (const [pattern, label] of forbiddenPatterns) {
    if (pattern.test(contentWithoutXmlns)) {
      errors.push(`${filePath}: Forbidden SVG construct detected (${label}).`);
    }
  }

  // Lightweight XML tag balance check
  const tagStack: string[] = [];
  const tagRegex = /<\/?([a-zA-Z][a-zA-Z0-9:-]*)(?:\s[^<>]*?)?\s*(\/?)>/g;
  let match: RegExpExecArray | null;
  while ((match = tagRegex.exec(content)) !== null) {
    const full = match[0];
    const tagName = match[1] ?? '';
    const selfClosing = match[2] === '/' || full.startsWith('<?') || full.startsWith('<!');
    if (selfClosing) continue;
    if (full.startsWith('</')) {
      const top = tagStack.pop();
      if (top !== tagName) {
        errors.push(`${filePath}: Mismatched XML closing tag </${tagName}> (expected </${top ?? 'none'}>).`);
        break;
      }
    } else {
      tagStack.push(tagName);
    }
  }
  if (tagStack.length > 0) {
    errors.push(`${filePath}: Unclosed XML tag(s): ${tagStack.join(', ')}.`);
  }
}

export async function validateAll(): Promise<ValidationReport> {
  const errors: string[] = [];
  const warnings: string[] = [];
  let checkedAssets = 0;
  let totalBytes = 0;

  const expectedAssets = [
    'hero.svg',
    'section-selected-work.svg',
    'section-recognition.svg',
    'section-interests.svg',
    'section-academic.svg',
    'section-contact.svg',
    'achievement-timeline.svg',
    'academic-institution.svg',
    'academic-affiliation.svg',
    'footer.svg',
    ...selectedProjects.map((p) => `project-${p.slug}.svg`),
    ...additionalProjects.map((p) => `additional-${p.slug}.svg`),
    ...achievements.map((a) => `achievement-${a.id.toLowerCase()}.svg`),
    ...interestDomains.map((d) => `interest-${d.id}.svg`),
    ...profile.contacts.map((c) => `contact-${c.id}.svg`),
  ];

  for (const mode of THEME_MODES) {
    for (const fileName of expectedAssets) {
      const rel = `assets/${mode}/${fileName}`;
      const abs = path.join(ROOT_DIR, rel);
      try {
        const content = await fs.readFile(abs, 'utf8');
        const bytes = Buffer.byteLength(content, 'utf8');
        totalBytes += bytes;
        checkedAssets += 1;
        if (bytes > 30 * 1024) {
          warnings.push(`${rel}: Large SVG size (${bytes} bytes).`);
        }
        validateSvgXmlStructure(content, rel, errors);
      } catch {
        errors.push(`${rel}: Expected generated SVG file is missing.`);
      }
    }
  }

  // Contrast checks (WCAG AA 4.5:1 for normal text on both primary and secondary surfaces)
  for (const mode of THEME_MODES) {
    const palette = colorPalettes[mode];
    const pairs: Array<[string, string, string]> = [
      ['primaryText on primarySurface', palette.primaryText, palette.primarySurface],
      ['secondaryText on primarySurface', palette.secondaryText, palette.primarySurface],
      ['primaryAccent on primarySurface', palette.primaryAccent, palette.primarySurface],
      ['achievementAccent on primarySurface', palette.achievementAccent, palette.primarySurface],
      ['primaryText on secondarySurface', palette.primaryText, palette.secondarySurface],
      ['secondaryText on secondarySurface', palette.secondaryText, palette.secondarySurface],
      ['primaryAccent on secondarySurface', palette.primaryAccent, palette.secondarySurface],
      ['achievementAccent on secondarySurface', palette.achievementAccent, palette.secondarySurface],
    ];
    for (const [label, fg, bg] of pairs) {
      const ratio = contrastRatio(fg, bg);
      if (ratio < 4.5) {
        errors.push(`Theme "${mode}" contrast failure for ${label}: ${ratio.toFixed(2)}:1 (< 4.5:1).`);
      }
    }
  }

  // Project card text wrapping & truncation safety checks
  const projectDims = getProjectCardDimensions();
  for (const project of selectedProjects) {
    const titleWrap = wrapText(project.title, projectDims.innerWidth, typography.cardTitle, 2);
    if (titleWrap.truncated) {
      errors.push(`Project "${project.slug}": Title truncated beyond 2 lines.`);
    }
    const descWrap = wrapText(project.description, projectDims.innerWidth, typography.cardBody, 3);
    if (descWrap.truncated) {
      warnings.push(`Project "${project.slug}": Description truncated beyond 3 lines.`);
    }
    if (estimateTextWidth(project.category, typography.cardMeta) > 250) {
      warnings.push(`Project "${project.slug}": Category label may crowd year metadata.`);
    }
  }

  // README checks
  const readmePath = path.join(ROOT_DIR, 'README.md');
  const readme = await fs.readFile(readmePath, 'utf8');

  if (!readme.includes(profile.principle)) {
    errors.push('README.md: Personal principle statement is missing.');
  }
  if (/<script|<style|<iframe|<foreignObject/i.test(readme)) {
    errors.push('README.md: Contains HTML tags unsupported by GitHub Markdown.');
  }
  if (
    readme.includes('github.com/Denuwan392/selective-swarm-coordination') ||
    readme.includes('github.com/Denuwan392/deutsch-recall')
  ) {
    errors.push('README.md: Contains unverified 404 repository URL.');
  }

  const assetRefs = [...readme.matchAll(/\.\/assets\/(?:light|dark)\/[a-z0-9-]+\.svg/g)].map(
    (m) => m[0],
  );
  if (assetRefs.length === 0) {
    errors.push('README.md: No themed SVG asset references found.');
  }
  for (const ref of assetRefs) {
    const abs = path.join(ROOT_DIR, ref.replace(/^\.\//, ''));
    try {
      await fs.access(abs);
    } catch {
      errors.push(`README.md: Broken relative asset path "${ref}".`);
    }
  }

  return { checkedAssets, totalBytes, errors, warnings };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const report = await validateAll();
  console.log(
    `Validated ${report.checkedAssets} SVG assets (${(report.totalBytes / 1024).toFixed(1)} KB total).`,
  );
  for (const w of report.warnings) {
    console.warn(`WARN: ${w}`);
  }
  if (report.errors.length > 0) {
    for (const e of report.errors) {
      console.error(`ERROR: ${e}`);
    }
    process.exitCode = 1;
  } else {
    console.log('All SVG, contrast, layout, and README checks passed.');
  }
}
