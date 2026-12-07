import assert from 'node:assert/strict';
import test from 'node:test';
import { achievements } from '../src/data/achievements.js';
import { profile } from '../src/data/profile.js';
import { additionalProjects, selectedProjects } from '../src/data/projects.js';
import { colorPalettes, THEME_MODES } from '../src/design/themes.js';
import { typography } from '../src/design/typography.js';
import { validateAll } from '../src/scripts/validate-assets.js';
import { contrastRatio, escapeXml } from '../src/utils/svg.js';
import { layoutTagPills, wrapText } from '../src/utils/textWrap.js';

test('XML escaping sanitizes special characters', () => {
  assert.equal(escapeXml(`A & B <C> "D" 'E'`), 'A &amp; B &lt;C&gt; &quot;D&quot; &#39;E&#39;');
});

test('wrapText splits long lines cleanly within maxWidth', () => {
  const res = wrapText(
    'A hybrid cognitive swarm architecture combining autonomous agents and deterministic recovery',
    260,
    typography.cardBody,
    4,
  );
  assert.equal(res.truncated, false);
  assert.ok(res.lines.length >= 2 && res.lines.length <= 4);
  assert.ok(res.maxLineWidth <= 260);
});

test('layoutTagPills fits pills within row bounds without overflow', () => {
  const { placements } = layoutTagPills(
    ['Multi-agent systems', 'Small language models', 'LoRA', 'Experimental evaluation'],
    22,
    272,
    386,
    typography.tag,
    { maxRows: 2 },
  );
  assert.equal(placements.length, 4);
  for (const pill of placements) {
    assert.ok(pill.x >= 22);
    assert.ok(pill.x + pill.width <= 22 + 386);
  }
});

test('all theme color palettes meet WCAG AA 4.5:1 contrast for text and accents', () => {
  for (const mode of THEME_MODES) {
    const p = colorPalettes[mode];
    assert.ok(contrastRatio(p.primaryText, p.primarySurface) >= 4.5);
    assert.ok(contrastRatio(p.secondaryText, p.primarySurface) >= 4.5);
    assert.ok(contrastRatio(p.primaryAccent, p.primarySurface) >= 4.5);
    assert.ok(contrastRatio(p.achievementAccent, p.primarySurface) >= 4.5);
  }
});

test('portfolio data preserves verified facts and avoids broken 404 repo links', () => {
  assert.equal(selectedProjects.length, 6);
  assert.equal(additionalProjects.length, 5);
  assert.equal(achievements.length, 4);
  assert.equal(profile.principle, 'Build carefully. Measure honestly. Publish what matters.');

  const allUrls = [
    ...selectedProjects.map((p) => p.repoUrl),
    ...additionalProjects.map((p) => p.repoUrl),
  ].filter(Boolean);

  for (const url of allUrls) {
    assert.ok(!url?.includes('selective-swarm-coordination'));
    assert.ok(!url?.includes('deutsch-recall'));
  }
});

test('generated SVG assets and README pass full validation', async () => {
  const report = await validateAll();
  assert.equal(report.errors.length, 0, report.errors.join('\n'));
  assert.ok(report.checkedAssets >= 60);
});
