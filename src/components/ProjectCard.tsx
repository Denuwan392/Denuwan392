import React from 'react';
import type { SelectedProject } from '../data/projects.js';
import type { Theme } from '../design/themes.js';
import { typography } from '../design/typography.js';
import { ArrowUpRightIcon, DistinctionMarkIcon, LockIcon } from '../utils/icons.js';
import { getProjectCardDimensions } from '../utils/layout.js';
import { estimateTextWidth, layoutTagPills, wrapText } from '../utils/textWrap.js';
import { ProjectIllustration } from './illustrations/ProjectIllustration.js';

export interface ProjectCardProps {
  project: SelectedProject;
  theme: Theme;
}

export function ProjectCard({ project, theme }: ProjectCardProps): React.JSX.Element {
  const c = theme.colors;
  const dims = getProjectCardDimensions();
  const width = dims.width;
  const cardHeight = 368;
  const viewHeight = cardHeight + 8;
  const pad = dims.padding;
  const innerW = dims.innerWidth;

  const rightMeta = project.year ?? (project.affiliation ? 'Industry Collaboration' : '');

  const wrappedTitle = wrapText(project.title, innerW, typography.cardTitle, 2);
  const wrappedDesc = wrapText(project.description, innerW, typography.cardBody, 3);
  const { placements: tagPills } = layoutTagPills(project.concepts, pad, 272, innerW, typography.tag, {
    horizontalPadding: 7.5,
    pillHeight: 20,
    gapX: 5,
    gapY: 5,
    maxRows: 2,
  });

  const isRunnerUp = project.recognition?.tier === 'runner-up';
  const badgeColor = isRunnerUp ? c.achievementAccent : c.primaryAccent;
  const footerLeftText = project.recognition
    ? project.recognition.label
    : project.affiliation
      ? project.affiliation
      : project.metric
        ? project.metric.context ?? ''
        : '';

  const statusText = project.repoStatus === 'public' ? 'Repository' : 'Private repo';
  const statusWidth = estimateTextWidth(statusText, typography.cardMeta);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${width} ${viewHeight}`}
      role="img"
      aria-labelledby={`title-${project.slug} desc-${project.slug}`}
    >
      <title id={`title-${project.slug}`}>{`${project.title} (${project.category})`}</title>
      <desc id={`desc-${project.slug}`}>{project.description}</desc>

      {/* Card container */}
      <rect
        x={0.5}
        y={0.5}
        width={width - 1}
        height={cardHeight - 1}
        rx={dims.radius}
        fill={c.primarySurface}
        stroke={c.border}
        strokeWidth={1}
      />

      {/* Subtle top accent bar for achievement-recognized projects */}
      {isRunnerUp ? (
        <rect x={pad} y={0.5} width={64} height={2.5} rx={1.25} fill={c.achievementAccent} />
      ) : null}

      {/* Header row */}
      <text
        x={pad}
        y={28}
        fontFamily={typography.cardId.fontFamily}
        fontSize={typography.cardId.fontSize}
        fontWeight={typography.cardId.fontWeight}
        fill={c.primaryAccent}
      >
        {project.id}
      </text>
      <text
        x={pad + estimateTextWidth(project.id, typography.cardId) + 6}
        y={28}
        fontFamily={typography.cardMeta.fontFamily}
        fontSize={typography.cardMeta.fontSize}
        fontWeight={typography.cardMeta.fontWeight}
        fill={c.mutedText}
      >
        {`· ${project.category}`}
      </text>
      {rightMeta ? (
        <text
          x={width - pad}
          y={28}
          textAnchor="end"
          fontFamily={typography.cardMeta.fontFamily}
          fontSize={typography.cardMeta.fontSize}
          fontWeight={typography.cardMeta.fontWeight}
          fill={c.secondaryText}
        >
          {rightMeta}
        </text>
      ) : null}

      {/* Project Title (1-2 lines) */}
      <text
        x={pad}
        y={54}
        fontFamily={typography.cardTitle.fontFamily}
        fontSize={typography.cardTitle.fontSize}
        fontWeight={typography.cardTitle.fontWeight}
        letterSpacing={typography.cardTitle.letterSpacing}
        fill={c.primaryText}
      >
        {wrappedTitle.lines.map((line, idx) => (
          <tspan key={idx} x={pad} dy={idx === 0 ? 0 : 21}>
            {line}
          </tspan>
        ))}
      </text>

      {/* Conceptual Illustration Window */}
      <ProjectIllustration
        kind={project.illustration}
        theme={theme}
        x={pad}
        y={94}
        width={innerW}
        height={106}
        metric={project.metric}
      />

      {/* Description (up to 3 lines) */}
      <text
        x={pad}
        y={220}
        fontFamily={typography.cardBody.fontFamily}
        fontSize={typography.cardBody.fontSize}
        fontWeight={typography.cardBody.fontWeight}
        fill={c.secondaryText}
      >
        {wrappedDesc.lines.map((line, idx) => (
          <tspan key={idx} x={pad} dy={idx === 0 ? 0 : 18.5}>
            {line}
          </tspan>
        ))}
      </text>

      {/* Technical concept pills */}
      <g>
        {tagPills.map((pill) => (
          <g key={pill.label}>
            <rect
              x={pill.x}
              y={pill.y}
              width={pill.width}
              height={pill.height}
              rx={4}
              fill={c.secondarySurface}
              stroke={c.borderSubtle}
              strokeWidth={1}
            />
            <text
              x={pill.x + pill.width / 2}
              y={pill.y + 13.5}
              textAnchor="middle"
              fontFamily={typography.tag.fontFamily}
              fontSize={typography.tag.fontSize}
              fontWeight={typography.tag.fontWeight}
              fill={c.secondaryText}
            >
              {pill.label}
            </text>
          </g>
        ))}
      </g>

      {/* Footer divider */}
      <line x1={pad} y1={330} x2={width - pad} y2={330} stroke={c.borderSubtle} strokeWidth={1} />

      {/* Footer left: recognition / collaboration / experiment context */}
      <g>
        {project.recognition ? (
          <DistinctionMarkIcon x={pad} y={342} size={13} color={badgeColor} filled={isRunnerUp} />
        ) : null}
        <text
          x={project.recognition ? pad + 18 : pad}
          y={352}
          fontFamily={typography.cardMeta.fontFamily}
          fontSize={10.5}
          fontWeight={project.recognition ? 600 : 500}
          fill={project.recognition ? badgeColor : c.mutedText}
        >
          {wrapText(footerLeftText, innerW - statusWidth - 36, typography.cardMeta, 1).lines[0] ?? ''}
        </text>
      </g>

      {/* Footer right: link affordance or private status */}
      <g>
        {project.repoStatus === 'public' ? (
          <>
            <text
              x={width - pad - 16}
              y={352}
              textAnchor="end"
              fontFamily={typography.cardMeta.fontFamily}
              fontSize={10.5}
              fontWeight={600}
              fill={c.primaryAccent}
            >
              {statusText}
            </text>
            <ArrowUpRightIcon x={width - pad - 13} y={341.5} size={13} color={c.primaryAccent} />
          </>
        ) : (
          <>
            <LockIcon x={width - pad - statusWidth - 18} y={342} size={12} color={c.mutedText} />
            <text
              x={width - pad}
              y={352}
              textAnchor="end"
              fontFamily={typography.cardMeta.fontFamily}
              fontSize={10.5}
              fontWeight={500}
              fill={c.mutedText}
            >
              {statusText}
            </text>
          </>
        )}
      </g>
    </svg>
  );
}
