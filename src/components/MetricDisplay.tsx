import React from 'react';
import type { Theme } from '../design/themes.js';
import { typography } from '../design/typography.js';
import { wrapText } from '../utils/textWrap.js';

export interface MetricDisplayProps {
  theme: Theme;
  x: number;
  y: number;
  width: number;
  height: number;
  value: string;
  label: string;
  context?: string;
  accent?: 'primary' | 'achievement';
}

export function MetricDisplay({
  theme,
  x,
  y,
  width,
  height,
  value,
  label,
  context,
  accent = 'primary',
}: MetricDisplayProps): React.JSX.Element {
  const c = theme.colors;
  const accentColor = accent === 'achievement' ? c.achievementAccent : c.primaryAccent;
  const wrappedLabel = wrapText(label, width - 22, typography.metricLabel, 2);
  const contextLine = context
    ? wrapText(context, width - 22, { ...typography.tag, fontSize: 9 }, 1).lines[0] ?? context
    : undefined;

  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        x={0}
        y={0}
        width={width}
        height={height}
        rx={6}
        fill={c.primarySurface}
        stroke={c.borderSubtle}
        strokeWidth={1}
      />
      <rect x={0} y={8} width={2.5} height={height - 16} rx={1.25} fill={accentColor} />
      <text
        x={12}
        y={26}
        fontFamily={typography.metricValue.fontFamily}
        fontSize={21}
        fontWeight={typography.metricValue.fontWeight}
        letterSpacing={typography.metricValue.letterSpacing}
        fill={accentColor}
      >
        {value}
      </text>
      <text
        x={12}
        y={43}
        fontFamily={typography.metricLabel.fontFamily}
        fontSize={11}
        fontWeight={typography.metricLabel.fontWeight}
        fill={c.primaryText}
      >
        {wrappedLabel.lines.map((line, idx) => (
          <tspan key={idx} x={12} dy={idx === 0 ? 0 : 14}>
            {line}
          </tspan>
        ))}
      </text>
      {contextLine ? (
        <text
          x={12}
          y={height - 9}
          fontFamily={typography.tag.fontFamily}
          fontSize={8.8}
          fontWeight={500}
          fill={c.mutedText}
        >
          {contextLine}
        </text>
      ) : null}
    </g>
  );
}
