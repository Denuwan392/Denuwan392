import React from 'react';

export interface IconProps {
  x?: number;
  y?: number;
  size?: number;
  color: string;
}

export function ArrowUpRightIcon({ x = 0, y = 0, size = 14, color }: IconProps): React.JSX.Element {
  const scale = size / 16;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} fill="none" stroke={color} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 11.5 L11.5 4.5" />
      <path d="M5.5 4.5 H11.5 V10.5" />
    </g>
  );
}

export function LockIcon({ x = 0, y = 0, size = 13, color }: IconProps): React.JSX.Element {
  const scale = size / 16;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <rect x={3.5} y={7} width={9} height={6.5} rx={1.5} />
      <path d="M5.5 7 V5 A2.5 2.5 0 0 1 10.5 5 V7" />
    </g>
  );
}

export function DistinctionMarkIcon({ x = 0, y = 0, size = 14, color, filled = false }: IconProps & { filled?: boolean }): React.JSX.Element {
  const scale = size / 16;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <polygon
        points="8,1.5 14.2,8 8,14.5 1.8,8"
        fill={filled ? color : 'none'}
        fillOpacity={filled ? 0.18 : 0}
        stroke={color}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <circle cx={8} cy={8} r={2} fill={color} />
    </g>
  );
}

export function ContactGlyph({
  kind,
  x = 0,
  y = 0,
  size = 18,
  color,
}: IconProps & { kind: 'linkedin' | 'github' | 'kaggle' | 'email' }): React.JSX.Element {
  const scale = size / 20;
  switch (kind) {
    case 'github':
      return (
        <g transform={`translate(${x}, ${y}) scale(${scale})`} fill="none" stroke={color} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
          <circle cx={10} cy={10} r={7.5} />
          <circle cx={7.5} cy={8.5} r={1} fill={color} stroke="none" />
          <circle cx={12.5} cy={8.5} r={1} fill={color} stroke="none" />
          <path d="M7 13.5 C8.5 14.8 11.5 14.8 13 13.5" />
          <path d="M5.5 5.5 L7.5 4 M14.5 5.5 L12.5 4" />
        </g>
      );
    case 'linkedin':
      return (
        <g transform={`translate(${x}, ${y}) scale(${scale})`} fill="none" stroke={color} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
          <rect x={2.5} y={2.5} width={15} height={15} rx={3} />
          <line x1={6.5} y1={8.5} x2={6.5} y2={14} />
          <circle cx={6.5} cy={6} r={0.9} fill={color} stroke="none" />
          <path d="M10 14 V8.5 M10 10.5 C10 8.8 13.5 8.5 13.5 10.8 V14" />
        </g>
      );
    case 'kaggle':
      return (
        <g transform={`translate(${x}, ${y}) scale(${scale})`} fill="none" stroke={color} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
          <rect x={2.5} y={2.5} width={15} height={15} rx={3} />
          <line x1={7} y1={5.5} x2={7} y2={14.5} />
          <path d="M12.5 7 L8.5 10.5 L13 14.5" />
        </g>
      );
    case 'email':
      return (
        <g transform={`translate(${x}, ${y}) scale(${scale})`} fill="none" stroke={color} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
          <rect x={2.5} y={4.5} width={15} height={11} rx={2} />
          <path d="M3 5.5 L10 11 L17 5.5" />
        </g>
      );
  }
}
