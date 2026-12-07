import React from 'react';
import type { InterestDomain } from '../data/interests.js';
import type { Theme } from '../design/themes.js';
import { typography } from '../design/typography.js';
import { getInterestCardDimensions } from '../utils/layout.js';
import { wrapText } from '../utils/textWrap.js';

export interface InterestGroupProps {
  domain: InterestDomain;
  theme: Theme;
}

export function InterestGroup({ domain, theme }: InterestGroupProps): React.JSX.Element {
  const c = theme.colors;
  const dims = getInterestCardDimensions();
  const titleLines = wrapText(domain.title, dims.innerWidth, { ...typography.cardTitle, fontSize: 15 }, 2).lines;
  const listStartY = titleLines.length > 1 ? 104 : 92;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${dims.width} ${dims.height + 8}`}
      role="img"
      aria-label={`${domain.title}: ${domain.topics.join(', ')}`}
    >
      <title>{domain.title}</title>
      <rect
        x={0.5}
        y={0.5}
        width={dims.width - 1}
        height={dims.height - 1}
        rx={dims.radius}
        fill={c.primarySurface}
        stroke={c.border}
        strokeWidth={1}
      />

      <text
        x={dims.padding}
        y={28}
        fontFamily={typography.sectionNumber.fontFamily}
        fontSize={11}
        fontWeight={600}
        letterSpacing={1.2}
        fill={c.primaryAccent}
      >
        {`DOMAIN ${domain.code}`}
      </text>

      <text
        x={dims.padding}
        y={52}
        fontFamily={typography.cardTitle.fontFamily}
        fontSize={15}
        fontWeight={600}
        fill={c.primaryText}
      >
        {titleLines.map((line, idx) => (
          <tspan key={idx} x={dims.padding} dy={idx === 0 ? 0 : 19}>
            {line}
          </tspan>
        ))}
      </text>

      <line
        x1={dims.padding}
        y1={listStartY - 14}
        x2={dims.width - dims.padding}
        y2={listStartY - 14}
        stroke={c.borderSubtle}
        strokeWidth={1}
      />

      {domain.topics.map((topic, idx) => {
        const y = listStartY + idx * 23;
        const wrapped = wrapText(topic, dims.innerWidth - 16, typography.cardBody, 1).lines[0] ?? topic;
        return (
          <g key={topic}>
            <circle cx={dims.padding + 4} cy={y - 4} r={2.2} fill={c.primaryAccent} />
            <text
              x={dims.padding + 14}
              y={y}
              fontFamily={typography.cardBody.fontFamily}
              fontSize={12.8}
              fill={c.secondaryText}
            >
              {wrapped}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
