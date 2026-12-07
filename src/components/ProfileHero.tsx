import React from 'react';
import type { ProfileData } from '../data/profile.js';
import type { Theme } from '../design/themes.js';
import { FONT_FAMILIES, typography } from '../design/typography.js';

export interface ProfileHeroProps {
  profile: ProfileData;
  theme: Theme;
}

export function ProfileHero({ profile, theme }: ProfileHeroProps): React.JSX.Element {
  const c = theme.colors;
  const width = 820;
  const height = 228;

  // Abstract state-space / multi-agent coordination lattice (right panel)
  const nodes = [
    { x: 604, y: 52, r: 5.5, label: 's₀', highlight: false },
    { x: 682, y: 36, r: 6, label: 'π₁', highlight: true },
    { x: 758, y: 68, r: 5.5, label: 'π₂', highlight: false },
    { x: 582, y: 130, r: 5, label: 'a₁', highlight: false },
    { x: 680, y: 114, r: 10.5, label: 'M', highlight: true, core: true },
    { x: 766, y: 150, r: 6, label: 's*', highlight: true },
    { x: 642, y: 186, r: 5.5, label: 'π₃', highlight: false },
    { x: 722, y: 192, r: 5, label: 'a₂', highlight: false },
  ];

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-labelledby="hero-title hero-desc"
    >
      <title id="hero-title">{`${profile.name} — BSc (Hons) in AI Undergraduate, ${profile.institution}`}</title>
      <desc id="hero-desc">
        {`BSc (Hons) in AI Undergraduate at ${profile.institution}. Machine Intelligence, Intelligent Systems, and Computational Intelligence.`}
      </desc>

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

      {/* Subtle architectural grid lines in the right computational field */}
      <g stroke={c.gridLine} strokeWidth={1}>
        <line x1={548} y1={20} x2={548} y2={208} />
        <line x1={614} y1={20} x2={614} y2={208} />
        <line x1={680} y1={20} x2={680} y2={208} />
        <line x1={746} y1={20} x2={746} y2={208} />
        <line x1={548} y1={56} x2={794} y2={56} />
        <line x1={548} y1={114} x2={794} y2={114} />
        <line x1={548} y1={172} x2={794} y2={172} />
      </g>

      {/* Concentric state-space reference rings */}
      <g fill="none" stroke={c.borderSubtle} strokeWidth={1}>
        <circle cx={680} cy={114} r={48} strokeDasharray="3 4" />
        <circle cx={680} cy={114} r={86} />
      </g>

      {/* Graph edges */}
      <g fill="none" stroke={c.border} strokeWidth={1.35}>
        <path d="M 604 52 L 682 36 L 758 68 L 766 150 L 722 192 L 642 186 L 582 130 Z" />
        <line x1={604} y1={52} x2={680} y2={114} />
        <line x1={758} y1={68} x2={680} y2={114} />
        <line x1={582} y1={130} x2={680} y2={114} />
        <line x1={642} y1={186} x2={680} y2={114} />
        <line x1={722} y1={192} x2={680} y2={114} />
      </g>

      {/* Highlighted coordination trajectory */}
      <path
        d="M 604 52 L 682 36 L 680 114 L 766 150"
        fill="none"
        stroke={c.primaryAccent}
        strokeWidth={1.9}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 680 114 L 758 68"
        fill="none"
        stroke={c.achievementAccent}
        strokeWidth={1.4}
        strokeDasharray="3 3"
      />

      {/* Nodes */}
      {nodes.map((node) => (
        <g key={node.label}>
          {node.core ? (
            <circle cx={node.x} cy={node.y} r={15} fill={c.primaryAccentSubtle} opacity={0.85} />
          ) : null}
          <circle
            cx={node.x}
            cy={node.y}
            r={node.r}
            fill={node.core ? c.primaryAccent : c.primarySurface}
            stroke={node.highlight ? c.primaryAccent : c.secondaryText}
            strokeWidth={node.core ? 2 : 1.75}
          />
          <text
            x={node.x + (node.core ? 14 : 9)}
            y={node.y - 7}
            fontFamily={FONT_FAMILIES.mono}
            fontSize={9.5}
            fontWeight={500}
            fill={c.mutedText}
          >
            {node.label}
          </text>
        </g>
      ))}

      {/* Left Swiss accent spine */}
      <rect x={28} y={36} width={3.5} height={156} rx={1.75} fill={c.primaryAccent} />

      {/* Clean editorial typography block */}
      <text
        x={46}
        y={80}
        fontFamily={typography.heroTitle.fontFamily}
        fontSize={40}
        fontWeight={typography.heroTitle.fontWeight}
        letterSpacing={typography.heroTitle.letterSpacing}
        fill={c.primaryText}
      >
        {profile.name}
      </text>

      <text
        x={48}
        y={116}
        fontFamily={typography.heroSubtitle.fontFamily}
        fontSize={16.5}
        fontWeight={400}
        fill={c.secondaryText}
      >
        {`BSc (Hons) in AI Undergraduate · ${profile.institution}`}
      </text>

      <line x1={48} y1={144} x2={520} y2={144} stroke={c.borderSubtle} strokeWidth={1} />

      <text
        x={48}
        y={174}
        fontFamily={FONT_FAMILIES.sans}
        fontSize={13.5}
        fontWeight={500}
        fill={c.primaryAccent}
      >
        Machine Intelligence · Intelligent Systems · Computational Intelligence
      </text>
    </svg>
  );
}
