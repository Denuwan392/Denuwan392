import React from 'react';
import type { ProfileData } from '../data/profile.js';
import type { Theme } from '../design/themes.js';
import { FONT_FAMILIES, typography } from '../design/typography.js';
import { estimateTextWidth } from '../utils/textWrap.js';

export interface ProfileHeroProps {
  profile: ProfileData;
  theme: Theme;
}

export function ProfileHero({ profile, theme }: ProfileHeroProps): React.JSX.Element {
  const c = theme.colors;
  const width = 820;
  const height = 252;

  const chipStyle = { ...typography.heroMeta, fontSize: 11 };
  const degreeW = Math.ceil(estimateTextWidth(profile.degree, chipStyle) + 22);
  const orgW = Math.ceil(estimateTextWidth(profile.organization, { ...chipStyle, fontWeight: 600 }) + 22);
  const locW = Math.ceil(estimateTextWidth(profile.location, chipStyle) + 22);
  const chipGap = 8;

  const chip1X = 0;
  const chip2X = chip1X + degreeW + chipGap;
  const chip3X = chip2X + orgW + chipGap;

  // Abstract state-space / multi-agent coordination lattice (right panel)
  const nodes = [
    { x: 604, y: 60, r: 5.5, label: 's₀', highlight: false },
    { x: 682, y: 42, r: 6, label: 'π₁', highlight: true },
    { x: 758, y: 76, r: 5.5, label: 'π₂', highlight: false },
    { x: 582, y: 142, r: 5, label: 'a₁', highlight: false },
    { x: 680, y: 124, r: 10.5, label: 'M', highlight: true, core: true },
    { x: 766, y: 162, r: 6, label: 's*', highlight: true },
    { x: 642, y: 200, r: 5.5, label: 'π₃', highlight: false },
    { x: 722, y: 206, r: 5, label: 'a₂', highlight: false },
  ];

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-labelledby="hero-title hero-desc"
    >
      <title id="hero-title">{`${profile.name} — ${profile.coreIdentity}`}</title>
      <desc id="hero-desc">
        {`${profile.degree}, ${profile.institution}. Current organization: ${profile.organization}, ${profile.location}.`}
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
        <line x1={548} y1={22} x2={548} y2={230} />
        <line x1={614} y1={22} x2={614} y2={230} />
        <line x1={680} y1={22} x2={680} y2={230} />
        <line x1={746} y1={22} x2={746} y2={230} />
        <line x1={548} y1={62} x2={794} y2={62} />
        <line x1={548} y1={124} x2={794} y2={124} />
        <line x1={548} y1={186} x2={794} y2={186} />
      </g>

      {/* Concentric state-space reference rings */}
      <g fill="none" stroke={c.borderSubtle} strokeWidth={1}>
        <circle cx={680} cy={124} r={52} strokeDasharray="3 4" />
        <circle cx={680} cy={124} r={92} />
      </g>

      {/* Graph edges */}
      <g fill="none" stroke={c.border} strokeWidth={1.35}>
        <path d="M 604 60 L 682 42 L 758 76 L 766 162 L 722 206 L 642 200 L 582 142 Z" />
        <line x1={604} y1={60} x2={680} y2={124} />
        <line x1={758} y1={76} x2={680} y2={124} />
        <line x1={582} y1={142} x2={680} y2={124} />
        <line x1={642} y1={200} x2={680} y2={124} />
        <line x1={722} y1={206} x2={680} y2={124} />
      </g>

      {/* Highlighted coordination trajectory */}
      <path
        d="M 604 60 L 682 42 L 680 124 L 766 162"
        fill="none"
        stroke={c.primaryAccent}
        strokeWidth={1.9}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 680 124 L 758 76"
        fill="none"
        stroke={c.achievementAccent}
        strokeWidth={1.4}
        strokeDasharray="3 3"
      />

      {/* Nodes */}
      {nodes.map((node) => (
        <g key={node.label}>
          {node.core ? (
            <circle cx={node.x} cy={node.y} r={16} fill={c.primaryAccentSubtle} opacity={0.85} />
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
            x={node.x + (node.core ? 15 : 9)}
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
      <rect x={28} y={34} width={3.5} height={184} rx={1.75} fill={c.primaryAccent} />

      {/* Editorial typography block */}
      <text
        x={46}
        y={52}
        fontFamily={typography.heroEyebrow.fontFamily}
        fontSize={12.5}
        fontWeight={typography.heroEyebrow.fontWeight}
        letterSpacing={typography.heroEyebrow.letterSpacing}
        fill={c.primaryAccent}
      >
        {`${profile.domainLabel} · ${profile.institution.toUpperCase()}`}
      </text>

      <text
        x={44}
        y={104}
        fontFamily={typography.heroTitle.fontFamily}
        fontSize={40}
        fontWeight={typography.heroTitle.fontWeight}
        letterSpacing={typography.heroTitle.letterSpacing}
        fill={c.primaryText}
      >
        {profile.name}
      </text>

      <text
        x={46}
        y={138}
        fontFamily={typography.heroSubtitle.fontFamily}
        fontSize={19}
        fontWeight={typography.heroSubtitle.fontWeight}
        fill={c.secondaryText}
      >
        {profile.coreIdentity}
      </text>

      <line x1={46} y1={166} x2={524} y2={166} stroke={c.borderSubtle} strokeWidth={1} />

      {/* Institutional & location metadata chips (dynamically sized to prevent overflow) */}
      <g transform="translate(46, 184)">
        <rect x={chip1X} y={0} width={degreeW} height={28} rx={5} fill={c.secondarySurface} stroke={c.borderSubtle} strokeWidth={1} />
        <text x={chip1X + degreeW / 2} y={18} textAnchor="middle" fontFamily={chipStyle.fontFamily} fontSize={chipStyle.fontSize} fontWeight={500} fill={c.primaryText}>
          {profile.degree}
        </text>

        <rect x={chip2X} y={0} width={orgW} height={28} rx={5} fill={c.primaryAccentSubtle} stroke={c.primaryAccent} strokeWidth={0.8} />
        <text x={chip2X + orgW / 2} y={18} textAnchor="middle" fontFamily={chipStyle.fontFamily} fontSize={chipStyle.fontSize} fontWeight={600} fill={c.primaryAccent}>
          {profile.organization}
        </text>

        <rect x={chip3X} y={0} width={locW} height={28} rx={5} fill={c.secondarySurface} stroke={c.borderSubtle} strokeWidth={1} />
        <text x={chip3X + locW / 2} y={18} textAnchor="middle" fontFamily={chipStyle.fontFamily} fontSize={chipStyle.fontSize} fontWeight={500} fill={c.secondaryText}>
          {profile.location}
        </text>
      </g>
    </svg>
  );
}
