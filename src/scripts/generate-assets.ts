import fs from 'node:fs/promises';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AcademicBackground } from '../components/AcademicBackground.js';
import { AchievementCard } from '../components/AchievementCard.js';
import { AchievementTimeline } from '../components/AchievementTimeline.js';
import { ContactLinks } from '../components/ContactLinks.js';
import { Footer } from '../components/Footer.js';
import { InterestGroup } from '../components/InterestGroup.js';
import { ProfileHero } from '../components/ProfileHero.js';
import { ProjectCard } from '../components/ProjectCard.js';
import { ProjectCollection } from '../components/ProjectCollection.js';
import { SectionHeading } from '../components/SectionHeading.js';
import { achievements } from '../data/achievements.js';
import { interestDomains } from '../data/interests.js';
import { profile } from '../data/profile.js';
import { additionalProjects, selectedProjects } from '../data/projects.js';
import { getTheme, THEME_MODES } from '../design/themes.js';
import { formatSvgDocument } from '../utils/svg.js';

export interface GeneratedAssetEntry {
  name: string;
  relativePathLight: string;
  relativePathDark: string;
  bytesLight: number;
  bytesDark: number;
}

const ROOT_DIR = path.resolve(import.meta.dirname, '../..');
const ASSETS_DIR = path.join(ROOT_DIR, 'assets');

function renderSvg(element: React.JSX.Element): string {
  return formatSvgDocument(renderToStaticMarkup(element));
}

export async function generateAllAssets(): Promise<GeneratedAssetEntry[]> {
  const manifest: GeneratedAssetEntry[] = [];

  for (const mode of THEME_MODES) {
    await fs.mkdir(path.join(ASSETS_DIR, mode), { recursive: true });
  }

  async function writeThemedAsset(
    fileName: string,
    buildElement: (mode: 'light' | 'dark') => React.JSX.Element,
  ): Promise<void> {
    const lightSvg = renderSvg(buildElement('light'));
    const darkSvg = renderSvg(buildElement('dark'));

    const lightRel = `assets/light/${fileName}`;
    const darkRel = `assets/dark/${fileName}`;

    await fs.writeFile(path.join(ROOT_DIR, lightRel), lightSvg, 'utf8');
    await fs.writeFile(path.join(ROOT_DIR, darkRel), darkSvg, 'utf8');

    manifest.push({
      name: fileName,
      relativePathLight: lightRel,
      relativePathDark: darkRel,
      bytesLight: Buffer.byteLength(lightSvg, 'utf8'),
      bytesDark: Buffer.byteLength(darkSvg, 'utf8'),
    });
  }

  await writeThemedAsset('hero.svg', (mode) =>
    React.createElement(ProfileHero, { profile, theme: getTheme(mode) }),
  );

  const headings: Array<{ file: string; index: string; title: string; subtitle: string }> = [
    {
      file: 'section-selected-work.svg',
      index: '01',
      title: 'Selected Work',
      subtitle: 'Systems, empirical studies & intelligent architectures',
    },
    {
      file: 'section-recognition.svg',
      index: '02',
      title: 'Competition Recognition',
      subtitle: 'Selected hackathon & national AI distinctions',
    },
    {
      file: 'section-interests.svg',
      index: '03',
      title: 'Areas of Interest',
      subtitle: 'Core intellectual domains & foundations',
    },
    {
      file: 'section-academic.svg',
      index: '04',
      title: 'Academic Background',
      subtitle: 'Degree program, organization & continuing study',
    },
    {
      file: 'section-contact.svg',
      index: '05',
      title: 'Contact & Profiles',
      subtitle: 'Verified channels',
    },
  ];

  for (const heading of headings) {
    await writeThemedAsset(heading.file, (mode) =>
      React.createElement(SectionHeading, {
        index: heading.index,
        title: heading.title,
        subtitle: heading.subtitle,
        theme: getTheme(mode),
      }),
    );
  }

  for (const project of selectedProjects) {
    await writeThemedAsset(`project-${project.slug}.svg`, (mode) =>
      React.createElement(ProjectCard, { project, theme: getTheme(mode) }),
    );
  }

  for (const project of additionalProjects) {
    await writeThemedAsset(`additional-${project.slug}.svg`, (mode) =>
      React.createElement(ProjectCollection, { project, theme: getTheme(mode) }),
    );
  }

  await writeThemedAsset('achievement-timeline.svg', (mode) =>
    React.createElement(AchievementTimeline, { achievements, theme: getTheme(mode) }),
  );

  for (const achievement of achievements) {
    await writeThemedAsset(`achievement-${achievement.id.toLowerCase()}.svg`, (mode) =>
      React.createElement(AchievementCard, { achievement, theme: getTheme(mode) }),
    );
  }

  for (const domain of interestDomains) {
    await writeThemedAsset(`interest-${domain.id}.svg`, (mode) =>
      React.createElement(InterestGroup, { domain, theme: getTheme(mode) }),
    );
  }

  await writeThemedAsset('academic-institution.svg', (mode) =>
    React.createElement(AcademicBackground, {
      profile,
      theme: getTheme(mode),
      variant: 'institution',
    }),
  );

  await writeThemedAsset('academic-affiliation.svg', (mode) =>
    React.createElement(AcademicBackground, {
      profile,
      theme: getTheme(mode),
      variant: 'affiliation',
    }),
  );

  for (const contact of profile.contacts) {
    await writeThemedAsset(`contact-${contact.id}.svg`, (mode) =>
      React.createElement(ContactLinks, { contact, theme: getTheme(mode) }),
    );
  }

  await writeThemedAsset('footer.svg', (mode) =>
    React.createElement(Footer, { profile, theme: getTheme(mode) }),
  );

  return manifest;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const manifest = await generateAllAssets();
  console.log(`Generated ${manifest.length} themed SVG asset pairs (${manifest.length * 2} files).`);
}
