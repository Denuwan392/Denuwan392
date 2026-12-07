import fs from 'node:fs/promises';
import path from 'node:path';
import { achievements } from '../data/achievements.js';
import { interestDomains } from '../data/interests.js';
import { profile } from '../data/profile.js';
import { additionalProjects, selectedProjects } from '../data/projects.js';
import { layout } from '../design/tokens.js';

const ROOT_DIR = path.resolve(import.meta.dirname, '../..');

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function pictureTag(fileName: string, alt: string, width: string | number): string {
  return [
    '<picture>',
    `  <source media="(prefers-color-scheme: dark)" srcset="./assets/dark/${fileName}">`,
    `  <img src="./assets/light/${fileName}" alt="${escapeHtmlAttr(alt)}" width="${width}">`,
    '</picture>',
  ].join('\n');
}

function linkedPicture(
  fileName: string,
  alt: string,
  width: string | number,
  href?: string,
): string {
  const pic = pictureTag(fileName, alt, width);
  if (!href) {
    return pic;
  }
  return `<a href="${escapeHtmlAttr(href)}">\n${pic}\n</a>`;
}

function renderSectionHeading(fileName: string, alt: string): string {
  return `<p align="center">\n${pictureTag(fileName, alt, '100%')}\n</p>`;
}

function renderSelectedWorkCards(): string {
  const cards = selectedProjects.map((project) => {
    const parts = [
      `${project.title} (${project.category}${project.year ? `, ${project.year}` : ''})`,
      project.description,
    ];
    if (project.metric) {
      parts.push(`Measured result: ${project.metric.value} ${project.metric.label} (${project.metric.context ?? ''}).`);
    }
    if (project.recognition) {
      parts.push(`Recognition: ${project.recognition.label}.`);
    }
    parts.push(`Concepts: ${project.concepts.join(', ')}.`);
    parts.push(project.repoStatus === 'public' ? 'Public repository.' : 'Private repository.');

    return linkedPicture(
      `project-${project.slug}.svg`,
      parts.join(' '),
      layout.cardWidth,
      project.repoUrl,
    );
  });

  // Group into pairs cleanly so GitHub renders 2 columns on desktop and wraps on narrow screens.
  const rows: string[] = [];
  for (let i = 0; i < cards.length; i += 2) {
    const pair = cards.slice(i, i + 2).join('\n');
    rows.push(`<p align="center">\n${pair}\n</p>`);
  }
  return rows.join('\n\n');
}

function renderRecognitionCards(): string {
  const cards = achievements.map((item) =>
    pictureTag(
      `achievement-${item.id.toLowerCase()}.svg`,
      `${item.year} ${item.competition}: ${item.distinction} — ${item.project}.`,
      layout.cardWidth,
    ),
  );

  const rows: string[] = [];
  for (let i = 0; i < cards.length; i += 2) {
    const pair = cards.slice(i, i + 2).join('\n');
    rows.push(`<p align="center">\n${pair}\n</p>`);
  }
  return rows.join('\n\n');
}

function renderInterestCards(): string {
  const cards = interestDomains.map((domain) =>
    pictureTag(
      `interest-${domain.id}.svg`,
      `${domain.title}: ${domain.topics.join(', ')}.`,
      layout.interestCardWidth,
    ),
  );
  return `<p align="center">\n${cards.join('\n')}\n</p>`;
}

function renderAcademicCards(): string {
  const left = pictureTag(
    'academic-institution.svg',
    `${profile.academic.institution} (${profile.academic.period}) — ${profile.academic.degree}, ${profile.academic.faculty}, ${profile.academic.department}.`,
    layout.cardWidth,
  );
  const right = pictureTag(
    'academic-affiliation.svg',
    `${profile.organization} — Selected learning: ${profile.academic.selectedLearning.join('; ')}.`,
    layout.cardWidth,
  );
  return `<p align="center">\n${left}\n${right}\n</p>`;
}

function renderAdditionalProjectCards(): string {
  const cards = additionalProjects.map((project) =>
    linkedPicture(
      `additional-${project.slug}.svg`,
      `${project.title} (${project.domain}) — ${project.focus}`,
      layout.cardWidth,
      project.repoUrl,
    ),
  );

  const rows: string[] = [];
  for (let i = 0; i < cards.length; i += 2) {
    const pair = cards.slice(i, i + 2).join('\n');
    rows.push(`<p align="center">\n${pair}\n</p>`);
  }
  return rows.join('\n\n');
}

function renderContactCards(): string {
  const cards = profile.contacts.map((contact) =>
    linkedPicture(
      `contact-${contact.id}.svg`,
      `${contact.label}: ${contact.handle}`,
      layout.contactCardWidth,
      contact.href,
    ),
  );
  return `<p align="center">\n${cards.join('\n')}\n</p>`;
}

function renderAccessibleTextIndex(): string {
  const selectedRows = selectedProjects.map((p) => {
    const titleCell = p.repoUrl ? `[${p.title}](${p.repoUrl})` : `${p.title} *(private repository)*`;
    const highlight = p.metric
      ? `${p.metric.value} ${p.metric.label} (${p.metric.context ?? ''})`
      : p.recognition?.label ?? p.affiliation ?? '—';
    return `| ${titleCell} | ${p.category} | ${highlight} |`;
  });

  const additionalRows = additionalProjects.map((p) => {
    const titleCell = p.repoUrl ? `[${p.title}](${p.repoUrl})` : `${p.title} *(private repository)*`;
    return `| ${titleCell} | ${p.domain} | ${p.focus} |`;
  });

  return [
    '| Project | Category | Outcome / Focus |',
    '| :--- | :--- | :--- |',
    ...selectedRows,
    ...additionalRows,
  ].join('\n');
}

export async function generateReadme(): Promise<string> {
  const templatePath = path.join(ROOT_DIR, 'README.template.md');
  const template = await fs.readFile(templatePath, 'utf8');

  const heroAlt = `${profile.name} — ${profile.coreIdentity} ${profile.degree}, ${profile.institution}. ${profile.organization}, ${profile.location}.`;
  const bioParagraphs = [
    ...profile.bio,
    `Interactive academic portfolio (when GitHub Pages is enabled): [${profile.portfolioUrl.replace(/^https?:\/\//, '')}](${profile.portfolioUrl})`,
  ].join('\n\n');

  const replacements: Record<string, string> = {
    '{{HERO_ALT}}': escapeHtmlAttr(heroAlt),
    '{{BIO_PARAGRAPHS}}': bioParagraphs,
    '{{SECTION_SELECTED_WORK}}': renderSectionHeading(
      'section-selected-work.svg',
      '01 Selected Work — Systems, empirical studies and intelligent architectures',
    ),
    '{{SELECTED_WORK_CARDS}}': renderSelectedWorkCards(),
    '{{SECTION_RECOGNITION}}': renderSectionHeading(
      'section-recognition.svg',
      '02 Competition Recognition — Selected hackathon and national AI distinctions',
    ),
    '{{RECOGNITION_CARDS}}': renderRecognitionCards(),
    '{{SECTION_INTERESTS}}': renderSectionHeading(
      'section-interests.svg',
      '03 Areas of Interest — Core intellectual domains and foundations',
    ),
    '{{INTEREST_CARDS}}': renderInterestCards(),
    '{{SECTION_ACADEMIC}}': renderSectionHeading(
      'section-academic.svg',
      '04 Academic Background — Degree program, organization and continuing study',
    ),
    '{{ACADEMIC_CARDS}}': renderAcademicCards(),
    '{{ADDITIONAL_COUNT}}': String(additionalProjects.length),
    '{{ADDITIONAL_PROJECT_CARDS}}': renderAdditionalProjectCards(),
    '{{SECTION_CONTACT}}': renderSectionHeading(
      'section-contact.svg',
      '05 Contact & Profiles — Verified channels',
    ),
    '{{CONTACT_CARDS}}': renderContactCards(),
    '{{ACCESSIBLE_TEXT_INDEX}}': renderAccessibleTextIndex(),
    '{{FOOTER_BANNER}}': `<p align="center">\n${pictureTag('footer.svg', `${profile.principle} — ${profile.name}`, '100%')}\n</p>`,
  };

  let output = template;
  for (const [token, value] of Object.entries(replacements)) {
    output = output.replace(token, value);
  }

  await fs.writeFile(path.join(ROOT_DIR, 'README.md'), output, 'utf8');
  return output;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  await generateReadme();
  console.log('Generated README.md from README.template.md.');
}
