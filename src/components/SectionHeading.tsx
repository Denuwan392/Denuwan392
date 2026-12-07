import React from 'react';
import type { Theme } from '../design/themes.js';
import { typography } from '../design/typography.js';

export interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
  theme: Theme;
}

export function SectionHeading({ index, title, subtitle, theme }: SectionHeadingProps): React.JSX.Element {
  const c = theme.colors;
  const width = 760;
  const height = 56;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={`${index} ${title}${subtitle ? ` — ${subtitle}` : ''}`}
    >
      <title>{`${index} / ${title}`}</title>
      <line x1={0} y1={10} x2={width} y2={10} stroke={c.border} strokeWidth={1} />
      <rect x={0} y={9} width={34} height={2.5} rx={1} fill={c.primaryAccent} />

      <text
        x={0}
        y={42}
        fontFamily={typography.sectionNumber.fontFamily}
        fontSize={13}
        fontWeight={typography.sectionNumber.fontWeight}
        letterSpacing={typography.sectionNumber.letterSpacing}
        fill={c.primaryAccent}
      >
        {index}
      </text>

      <text
        x={30}
        y={42}
        fontFamily={typography.sectionTitle.fontFamily}
        fontSize={22}
        fontWeight={typography.sectionTitle.fontWeight}
        letterSpacing={typography.sectionTitle.letterSpacing}
        fill={c.primaryText}
      >
        {title}
      </text>

      {subtitle ? (
        <text
          x={width}
          y={42}
          textAnchor="end"
          fontFamily={typography.sectionSubtitle.fontFamily}
          fontSize={13.5}
          fontWeight={typography.sectionSubtitle.fontWeight}
          fill={c.secondaryText}
        >
          {subtitle}
        </text>
      ) : null}
    </svg>
  );
}
