import React from 'react';
import type { AdditionalProject } from '../data/projects.js';
import type { Theme } from '../design/themes.js';
import { typography } from '../design/typography.js';
import { ArrowUpRightIcon, LockIcon } from '../utils/icons.js';
import { getCollectionItemDimensions } from '../utils/layout.js';
import { wrapText } from '../utils/textWrap.js';

export interface ProjectCollectionProps {
  project: AdditionalProject;
  theme: Theme;
}

export function ProjectCollection({ project, theme }: ProjectCollectionProps): React.JSX.Element {
  const c = theme.colors;
  const dims = getCollectionItemDimensions();
  const titleLines = wrapText(project.title, dims.innerWidth - 96, typography.cardTitle, 1).lines;
  const focusLines = wrapText(project.focus, dims.innerWidth, typography.cardBody, 2).lines;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${dims.width} ${dims.height + 8}`}
      role="img"
      aria-label={`${project.title} (${project.domain}): ${project.focus}`}
    >
      <title>{`${project.title} — ${project.domain}`}</title>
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
        y={25}
        fontFamily={typography.cardMeta.fontFamily}
        fontSize={10.5}
        fontWeight={600}
        fill={c.primaryAccent}
      >
        {`${project.id} · ${project.domain}`}
      </text>

      {project.repoStatus === 'public' ? (
        <g>
          <text
            x={dims.width - dims.padding - 16}
            y={25}
            textAnchor="end"
            fontFamily={typography.cardMeta.fontFamily}
            fontSize={10.5}
            fontWeight={600}
            fill={c.primaryAccent}
          >
            Repository
          </text>
          <ArrowUpRightIcon x={dims.width - dims.padding - 13} y={14.5} size={12.5} color={c.primaryAccent} />
        </g>
      ) : (
        <g>
          <LockIcon x={dims.width - dims.padding - 84} y={15} size={11.5} color={c.mutedText} />
          <text
            x={dims.width - dims.padding}
            y={25}
            textAnchor="end"
            fontFamily={typography.cardMeta.fontFamily}
            fontSize={10.5}
            fill={c.mutedText}
          >
            Private repo
          </text>
        </g>
      )}

      <text
        x={dims.padding}
        y={50}
        fontFamily={typography.cardTitle.fontFamily}
        fontSize={15}
        fontWeight={600}
        fill={c.primaryText}
      >
        {titleLines[0] ?? project.title}
      </text>

      <text
        x={dims.padding}
        y={72}
        fontFamily={typography.cardBody.fontFamily}
        fontSize={12.5}
        fill={c.secondaryText}
      >
        {focusLines.map((line, idx) => (
          <tspan key={idx} x={dims.padding} dy={idx === 0 ? 0 : 17}>
            {line}
          </tspan>
        ))}
      </text>
    </svg>
  );
}
