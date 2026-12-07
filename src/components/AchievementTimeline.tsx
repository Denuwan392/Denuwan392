import React from 'react';
import type { AchievementItem } from '../data/achievements.js';
import type { Theme } from '../design/themes.js';
import { typography } from '../design/typography.js';
import { DistinctionMarkIcon } from '../utils/icons.js';
import { wrapText } from '../utils/textWrap.js';

export interface AchievementTimelineProps {
  achievements: readonly AchievementItem[];
  theme: Theme;
}

export function AchievementTimeline({ achievements, theme }: AchievementTimelineProps): React.JSX.Element {
  const c = theme.colors;
  const width = 876;
  const height = 132;
  const items = achievements.slice(0, 4);
  const colWidth = (width - 40) / Math.max(items.length, 1);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Competition recognition timeline from 2025 to 2026"
    >
      <title>Competition Recognition Timeline</title>
      <rect
        x={0.5}
        y={0.5}
        width={width - 1}
        height={height - 1}
        rx={12}
        fill={c.primarySurface}
        stroke={c.border}
        strokeWidth={1}
      />

      {/* Horizontal rail */}
      <line x1={36} y1={34} x2={width - 36} y2={34} stroke={c.border} strokeWidth={1.5} />

      {items.map((item, idx) => {
        const x = 24 + idx * colWidth;
        const isRunnerUp = item.tier === 'runner-up';
        const markerColor = isRunnerUp ? c.achievementAccent : c.primaryAccent;
        const compLines = wrapText(item.competition, colWidth - 16, typography.smallLabel, 2).lines;

        return (
          <g key={item.id}>
            <DistinctionMarkIcon x={x + 4} y={27} size={14} color={markerColor} filled={isRunnerUp} />
            <text
              x={x + 24}
              y={24}
              fontFamily={typography.cardMeta.fontFamily}
              fontSize={10.5}
              fontWeight={600}
              fill={markerColor}
            >
              {`${item.year} · ${item.distinction}`}
            </text>
            <text
              x={x + 4}
              y={59}
              fontFamily={typography.smallLabel.fontFamily}
              fontSize={13}
              fontWeight={600}
              fill={c.primaryText}
            >
              {compLines.map((line, lineIdx) => (
                <tspan key={lineIdx} x={x + 4} dy={lineIdx === 0 ? 0 : 17}>
                  {line}
                </tspan>
              ))}
            </text>
            <text
              x={x + 4}
              y={104}
              fontFamily={typography.cardMeta.fontFamily}
              fontSize={11}
              fill={c.secondaryText}
            >
              {item.project}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
