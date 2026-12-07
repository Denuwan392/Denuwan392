import React from 'react';
import type { ProfileData } from '../data/profile.js';
import type { Theme } from '../design/themes.js';
import { typography } from '../design/typography.js';

export interface FooterProps {
  profile: ProfileData;
  theme: Theme;
}

export function Footer({ profile, theme }: FooterProps): React.JSX.Element {
  const c = theme.colors;
  const width = 760;
  const height = 88;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={`${profile.principle} — ${profile.name}`}
    >
      <title>{profile.principle}</title>
      <line x1={0} y1={8} x2={width} y2={8} stroke={c.border} strokeWidth={1} />
      <rect x={width / 2 - 24} y={6.75} width={48} height={2.5} rx={1.25} fill={c.primaryAccent} />

      <text
        x={width / 2}
        y={44}
        textAnchor="middle"
        fontFamily={typography.cardTitle.fontFamily}
        fontSize={17}
        fontWeight={500}
        fontStyle="italic"
        fill={c.primaryText}
      >
        {`“${profile.principle}”`}
      </text>

      <text
        x={width / 2}
        y={69}
        textAnchor="middle"
        fontFamily={typography.cardMeta.fontFamily}
        fontSize={12}
        fill={c.mutedText}
      >
        {`${profile.name} · ${profile.institution} · ${profile.organization}`}
      </text>
    </svg>
  );
}
