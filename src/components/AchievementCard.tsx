import React from 'react';
import type { AchievementItem } from '../data/achievements.js';
import type { Theme } from '../design/themes.js';
import { typography } from '../design/typography.js';
import { DistinctionMarkIcon } from '../utils/icons.js';
import { getAchievementCardDimensions } from '../utils/layout.js';
import { estimateTextWidth, wrapText } from '../utils/textWrap.js';

export interface AchievementCardProps {
  achievement: AchievementItem;
  theme: Theme;
}

export function AchievementCard({ achievement, theme }: AchievementCardProps): React.JSX.Element {
  const c = theme.colors;
  const dims = getAchievementCardDimensions();
  const isRunnerUp = achievement.tier === 'runner-up';
  const accentColor = isRunnerUp ? c.achievementAccent : c.primaryAccent;
  const badgeBg = isRunnerUp ? c.achievementAccentSubtle : c.secondarySurface;
  const badgeBorder = isRunnerUp ? c.achievementAccent : c.border;
  const badgeTextColor = isRunnerUp ? c.achievementAccent : c.secondaryText;

  const badgeW = Math.ceil(estimateTextWidth(achievement.distinction, typography.tag) + 18);
  const titleLines = wrapText(achievement.competition, dims.innerWidth - 28, typography.cardTitle, 1).lines;
  const subText = `${achievement.project}${achievement.note ? ` · ${achievement.note}` : ''}`;
  const subLines = wrapText(subText, dims.innerWidth - 28, typography.cardBody, 2).lines;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${dims.width} ${dims.height + 8}`}
      role="img"
      aria-label={`${achievement.year} ${achievement.competition} — ${achievement.distinction} (${achievement.project})`}
    >
      <title>{`${achievement.competition} — ${achievement.distinction}`}</title>
      <rect
        x={0.5}
        y={0.5}
        width={dims.width - 1}
        height={dims.height - 1}
        rx={dims.radius}
        fill={c.primarySurface}
        stroke={isRunnerUp ? c.achievementAccent : c.border}
        strokeWidth={isRunnerUp ? 1.2 : 1}
      />

      {/* Timeline vertical rail on the left */}
      <line x1={26} y1={16} x2={26} y2={dims.height - 16} stroke={c.borderSubtle} strokeWidth={1.5} />
      <DistinctionMarkIcon x={19} y={21} size={14} color={accentColor} filled={isRunnerUp} />

      {/* Top metadata row: year + distinction pill */}
      <text
        x={44}
        y={32}
        fontFamily={typography.cardMeta.fontFamily}
        fontSize={11.5}
        fontWeight={600}
        fill={accentColor}
      >
        {achievement.year}
      </text>

      <rect
        x={dims.width - dims.padding - badgeW}
        y={18}
        width={badgeW}
        height={20}
        rx={4}
        fill={badgeBg}
        stroke={badgeBorder}
        strokeWidth={0.9}
      />
      <text
        x={dims.width - dims.padding - badgeW / 2}
        y={31.5}
        textAnchor="middle"
        fontFamily={typography.tag.fontFamily}
        fontSize={10.5}
        fontWeight={600}
        fill={badgeTextColor}
      >
        {achievement.distinction}
      </text>

      {/* Competition title */}
      <text
        x={44}
        y={60}
        fontFamily={typography.cardTitle.fontFamily}
        fontSize={15.5}
        fontWeight={600}
        fill={c.primaryText}
      >
        {titleLines[0] ?? ''}
      </text>

      {/* Project & context */}
      <text
        x={44}
        y={82}
        fontFamily={typography.cardBody.fontFamily}
        fontSize={12.5}
        fontWeight={400}
        fill={c.secondaryText}
      >
        {subLines.map((line, idx) => (
          <tspan key={idx} x={44} dy={idx === 0 ? 0 : 17}>
            {line}
          </tspan>
        ))}
      </text>
    </svg>
  );
}
