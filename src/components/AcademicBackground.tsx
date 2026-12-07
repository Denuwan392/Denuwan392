import React from 'react';
import type { ProfileData } from '../data/profile.js';
import type { Theme } from '../design/themes.js';
import { typography } from '../design/typography.js';
import { layout, radii } from '../utils/layout.js';
import { wrapText } from '../utils/textWrap.js';

export interface AcademicBackgroundProps {
  profile: ProfileData;
  theme: Theme;
  variant?: 'institution' | 'affiliation';
}

export function AcademicBackground({
  profile,
  theme,
  variant = 'institution',
}: AcademicBackgroundProps): React.JSX.Element {
  const c = theme.colors;
  const width = layout.cardWidth;
  const height = 216;
  const pad = 22;
  const innerW = width - pad * 2;

  if (variant === 'affiliation') {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={`0 0 ${width} ${height + 8}`}
        role="img"
        aria-label={`Current organization: ${profile.organization}. Selected learning: ${profile.academic.selectedLearning.join(', ')}`}
      >
        <title>{`${profile.organization} & Selected Learning`}</title>
        <rect
          x={0.5}
          y={0.5}
          width={width - 1}
          height={height - 1}
          rx={radii.lg}
          fill={c.primarySurface}
          stroke={c.border}
          strokeWidth={1}
        />

        <text
          x={pad}
          y={28}
          fontFamily={typography.cardId.fontFamily}
          fontSize={11}
          fontWeight={600}
          fill={c.primaryAccent}
        >
          ORGANIZATION &amp; CONTINUING STUDY
        </text>

        <text
          x={pad}
          y={56}
          fontFamily={typography.cardTitle.fontFamily}
          fontSize={17}
          fontWeight={600}
          fill={c.primaryText}
        >
          {profile.organization}
        </text>
        <text
          x={pad}
          y={76}
          fontFamily={typography.cardBody.fontFamily}
          fontSize={13}
          fill={c.secondaryText}
        >
          Applied Artificial Intelligence · Sri Lanka
        </text>

        <line x1={pad} y1={94} x2={width - pad} y2={94} stroke={c.borderSubtle} strokeWidth={1} />

        <text
          x={pad}
          y={114}
          fontFamily={typography.cardMeta.fontFamily}
          fontSize={10.5}
          fontWeight={600}
          fill={c.mutedText}
        >
          SELECTED COURSEWORK
        </text>

        {profile.academic.selectedLearning.map((item, idx) => {
          const line = wrapText(item, innerW - 14, typography.cardBody, 1).lines[0] ?? item;
          const y = 138 + idx * 24;
          return (
            <g key={item}>
              <circle cx={pad + 4} cy={y - 4} r={2.2} fill={c.primaryAccent} />
              <text
                x={pad + 14}
                y={y}
                fontFamily={typography.cardBody.fontFamily}
                fontSize={12.5}
                fill={c.secondaryText}
              >
                {line}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${width} ${height + 8}`}
      role="img"
      aria-label={`${profile.academic.degree}, ${profile.academic.institution} (${profile.academic.period})`}
    >
      <title>{`${profile.academic.institution} — ${profile.academic.degree}`}</title>
      <rect
        x={0.5}
        y={0.5}
        width={width - 1}
        height={height - 1}
        rx={radii.lg}
        fill={c.primarySurface}
        stroke={c.border}
        strokeWidth={1}
      />

      <text
        x={pad}
        y={28}
        fontFamily={typography.cardId.fontFamily}
        fontSize={11}
        fontWeight={600}
        fill={c.primaryAccent}
      >
        ACADEMIC DEGREE
      </text>

      <text
        x={width - pad}
        y={28}
        textAnchor="end"
        fontFamily={typography.cardMeta.fontFamily}
        fontSize={11}
        fontWeight={500}
        fill={c.secondaryText}
      >
        {profile.academic.period}
      </text>

      <text
        x={pad}
        y={56}
        fontFamily={typography.cardTitle.fontFamily}
        fontSize={17}
        fontWeight={600}
        fill={c.primaryText}
      >
        {profile.academic.institution}
      </text>

      <text
        x={pad}
        y={80}
        fontFamily={typography.cardBody.fontFamily}
        fontSize={14}
        fontWeight={500}
        fill={c.primaryAccent}
      >
        {profile.academic.degree}
      </text>

      <line x1={pad} y1={100} x2={width - pad} y2={100} stroke={c.borderSubtle} strokeWidth={1} />

      <text
        x={pad}
        y={124}
        fontFamily={typography.cardBody.fontFamily}
        fontSize={12.8}
        fill={c.secondaryText}
      >
        {profile.academic.faculty}
      </text>
      <text
        x={pad}
        y={146}
        fontFamily={typography.cardBody.fontFamily}
        fontSize={12.8}
        fill={c.secondaryText}
      >
        {profile.academic.department}
      </text>

      <rect x={pad} y={168} width={166} height={26} rx={5} fill={c.secondarySurface} stroke={c.borderSubtle} strokeWidth={1} />
      <text
        x={pad + 12}
        y={185}
        fontFamily={typography.cardMeta.fontFamily}
        fontSize={11}
        fill={c.secondaryText}
      >
        {`Moratuwa · ${profile.location}`}
      </text>
    </svg>
  );
}
