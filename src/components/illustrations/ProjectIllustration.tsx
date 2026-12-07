import React from 'react';
import type { IllustrationKind, ProjectMetric } from '../../data/projects.js';
import type { Theme } from '../../design/themes.js';
import { FONT_FAMILIES } from '../../design/typography.js';
import { MetricDisplay } from '../MetricDisplay.js';

export interface ProjectIllustrationProps {
  kind: IllustrationKind;
  theme: Theme;
  x: number;
  y: number;
  width: number;
  height: number;
  metric?: ProjectMetric;
}

function SwarmGridworld({ theme, metric }: { theme: Theme; metric?: ProjectMetric }): React.JSX.Element {
  const c = theme.colors;
  const cols = 9;
  const rows = 4;
  const cell = 18;
  const originX = 10;
  const originY = 17;
  const obstacles = new Set(['2,1', '2,2', '5,0', '5,1', '6,2']);

  const gridRects: React.JSX.Element[] = [];
  for (let r = 0; r < rows; r += 1) {
    for (let col = 0; col < cols; col += 1) {
      const key = `${col},${r}`;
      const isObs = obstacles.has(key);
      gridRects.push(
        <rect
          key={key}
          x={originX + col * cell}
          y={originY + r * cell}
          width={cell - 2}
          height={cell - 2}
          rx={2.5}
          fill={isObs ? c.border : c.primarySurface}
          stroke={c.borderSubtle}
          strokeWidth={0.8}
        />,
      );
    }
  }

  return (
    <g>
      {gridRects}
      {/* Autonomous agent path 1 (deterministic recovery) */}
      <path
        d="M 18 61 H 36 V 79 H 90 V 43 H 144 V 25"
        fill="none"
        stroke={c.primaryAccent}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Alternative path 2 */}
      <path
        d="M 18 25 H 72 V 61 H 126 V 79"
        fill="none"
        stroke={c.secondaryText}
        strokeWidth={1.2}
        strokeDasharray="3 2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.75}
      />
      {/* Selective SLM consultation signal */}
      <path
        d="M 90 43 L 178 24"
        fill="none"
        stroke={c.achievementAccent}
        strokeWidth={1.3}
        strokeDasharray="2.5 2.5"
      />
      <polygon
        points="185,15 192,22 185,29 178,22"
        fill={c.achievementAccentSubtle}
        stroke={c.achievementAccent}
        strokeWidth={1.3}
      />
      <text
        x={185}
        y={42}
        textAnchor="middle"
        fontFamily={FONT_FAMILIES.mono}
        fontSize={8.5}
        fontWeight={600}
        fill={c.achievementAccent}
      >
        SLM
      </text>

      {/* Autonomous agent nodes */}
      <circle cx={18} cy={61} r={3.6} fill={c.primaryAccent} />
      <circle cx={90} cy={43} r={4} fill={c.primarySurface} stroke={c.achievementAccent} strokeWidth={1.8} />
      <circle cx={144} cy={25} r={3.6} fill={c.primaryAccent} />
      <circle cx={126} cy={79} r={3.2} fill={c.secondaryText} />

      <MetricDisplay
        theme={theme}
        x={202}
        y={10}
        width={166}
        height={86}
        value={metric?.value ?? '98.68%'}
        label={metric?.label ?? 'fewer mock-coordinator calls'}
        context={metric?.context ?? '360 runs · 6 gridworlds'}
        accent="primary"
      />
    </g>
  );
}

function VerificationGraph({ theme }: { theme: Theme }): React.JSX.Element {
  const c = theme.colors;
  const sources = [
    { label: 'Licence DB', y: 22 },
    { label: 'Offer Text', y: 53 },
    { label: 'Evidence KG', y: 84 },
  ];

  return (
    <g>
      {sources.map((src) => (
        <g key={src.label}>
          <path
            d={`M 90 ${src.y} C 124 ${src.y}, 130 53, 164 53`}
            fill="none"
            stroke={c.border}
            strokeWidth={1.3}
          />
          <rect
            x={12}
            y={src.y - 11}
            width={78}
            height={22}
            rx={4}
            fill={c.primarySurface}
            stroke={c.border}
            strokeWidth={1}
          />
          <text
            x={51}
            y={src.y + 3.5}
            textAnchor="middle"
            fontFamily={FONT_FAMILIES.mono}
            fontSize={9.2}
            fill={c.secondaryText}
          >
            {src.label}
          </text>
          <circle cx={90} cy={src.y} r={2.5} fill={c.primaryAccent} />
        </g>
      ))}

      {/* ReAct Reasoning Core */}
      <path d="M 234 53 H 276" fill="none" stroke={c.achievementAccent} strokeWidth={1.6} />
      <polygon points="273,49 280,53 273,57" fill={c.achievementAccent} />

      <rect
        x={164}
        y={25}
        width={70}
        height={56}
        rx={7}
        fill={c.primarySurface}
        stroke={c.primaryAccent}
        strokeWidth={1.4}
      />
      <text
        x={199}
        y={48}
        textAnchor="middle"
        fontFamily={FONT_FAMILIES.mono}
        fontSize={10}
        fontWeight={600}
        fill={c.primaryText}
      >
        ReAct
      </text>
      <text
        x={199}
        y={63}
        textAnchor="middle"
        fontFamily={FONT_FAMILIES.mono}
        fontSize={9}
        fill={c.primaryAccent}
      >
        Jac Graph
      </text>

      {/* Deterministic Risk Output */}
      <rect
        x={282}
        y={20}
        width={84}
        height={66}
        rx={6}
        fill={c.primarySurface}
        stroke={c.achievementAccent}
        strokeWidth={1.3}
      />
      <text
        x={324}
        y={38}
        textAnchor="middle"
        fontFamily={FONT_FAMILIES.mono}
        fontSize={9}
        fontWeight={600}
        fill={c.achievementAccent}
      >
        RISK SCORE
      </text>
      <rect x={296} y={47} width={56} height={6} rx={3} fill={c.secondarySurface} />
      <rect x={296} y={47} width={40} height={6} rx={3} fill={c.achievementAccent} />
      <text
        x={324}
        y={70}
        textAnchor="middle"
        fontFamily={FONT_FAMILIES.mono}
        fontSize={8.5}
        fill={c.secondaryText}
      >
        deterministic
      </text>
    </g>
  );
}

function NineAgentHub({ theme }: { theme: Theme }): React.JSX.Element {
  const c = theme.colors;
  const cx = 104;
  const cy = 53;
  const radius = 36;
  const agents = Array.from({ length: 9 }, (_, idx) => {
    const angle = (-Math.PI / 2) + (idx * 2 * Math.PI) / 9;
    return {
      idx,
      x: cx + Math.cos(angle) * radius,
      y: cy + Math.sin(angle) * radius,
    };
  });

  const domains = [
    { name: 'Inventory', y: 45 },
    { name: 'Budgeting', y: 59 },
    { name: 'Receipts', y: 73 },
    { name: 'Meal Plan', y: 87 },
  ];

  return (
    <g>
      <circle cx={cx} cy={cy} r={radius} fill="none" stroke={c.borderSubtle} strokeWidth={1} strokeDasharray="3 3" />
      {agents.map((a) => (
        <g key={a.idx}>
          <line x1={cx} y1={cy} x2={a.x} y2={a.y} stroke={c.border} strokeWidth={1.1} />
          <circle
            cx={a.x}
            cy={a.y}
            r={5}
            fill={c.primarySurface}
            stroke={a.idx % 3 === 0 ? c.primaryAccent : c.secondaryText}
            strokeWidth={1.4}
          />
        </g>
      ))}
      <circle cx={cx} cy={cy} r={11} fill={c.primarySurface} stroke={c.primaryAccent} strokeWidth={1.8} />
      <circle cx={cx} cy={cy} r={3.8} fill={c.primaryAccent} />

      {/* Orchestration readout */}
      <path d="M 155 53 H 200" fill="none" stroke={c.primaryAccent} strokeWidth={1.2} strokeDasharray="3 2" />
      <rect x={200} y={10} width={166} height={86} rx={6} fill={c.primarySurface} stroke={c.borderSubtle} strokeWidth={1} />
      <text x={212} y={27} fontFamily={FONT_FAMILIES.mono} fontSize={9.2} fontWeight={600} fill={c.primaryAccent}>
        9 AGENTS · LANGGRAPH
      </text>
      {domains.map((d, i) => (
        <g key={d.name}>
          <circle cx={216} cy={d.y - 3} r={2.2} fill={i % 2 === 0 ? c.primaryAccent : c.secondaryText} />
          <text x={225} y={d.y} fontFamily={FONT_FAMILIES.mono} fontSize={9.2} fill={c.secondaryText}>
            {d.name}
          </text>
        </g>
      ))}
    </g>
  );
}

function SpeakerWaveform({ theme }: { theme: Theme }): React.JSX.Element {
  const c = theme.colors;
  const bars = [
    { h: 16, seg: 0 }, { h: 28, seg: 0 }, { h: 42, seg: 0 }, { h: 24, seg: 0 }, { h: 34, seg: 0 }, { h: 14, seg: 0 },
    { h: 18, seg: 1 }, { h: 38, seg: 1 }, { h: 48, seg: 1 }, { h: 32, seg: 1 }, { h: 20, seg: 1 }, { h: 40, seg: 1 }, { h: 26, seg: 1 },
    { h: 15, seg: 2 }, { h: 30, seg: 2 }, { h: 22, seg: 2 }, { h: 36, seg: 2 }, { h: 18, seg: 2 },
  ];
  const segColors = [c.primaryAccent, c.achievementAccent, c.secondaryText];

  return (
    <g>
      <line x1={12} y1={52} x2={204} y2={52} stroke={c.borderSubtle} strokeWidth={1} />
      {bars.map((bar, idx) => {
        const bx = 14 + idx * 10;
        return (
          <rect
            key={idx}
            x={bx}
            y={52 - bar.h / 2}
            width={5.2}
            height={bar.h}
            rx={2.5}
            fill={segColors[bar.seg]}
            opacity={bar.seg === 2 ? 0.72 : 0.92}
          />
        );
      })}
      <text x={14} y={90} fontFamily={FONT_FAMILIES.mono} fontSize={8.5} fill={c.primaryAccent}>
        SPK A
      </text>
      <text x={74} y={90} fontFamily={FONT_FAMILIES.mono} fontSize={8.5} fill={c.achievementAccent}>
        SPK B
      </text>
      <text x={144} y={90} fontFamily={FONT_FAMILIES.mono} fontSize={8.5} fill={c.secondaryText}>
        SPK C
      </text>

      {/* Classification pipeline box */}
      <path d="M 204 52 H 224" fill="none" stroke={c.border} strokeWidth={1.3} />
      <rect x={224} y={13} width={142} height={80} rx={6} fill={c.primarySurface} stroke={c.borderSubtle} strokeWidth={1} />
      <text x={236} y={31} fontFamily={FONT_FAMILIES.mono} fontSize={9.2} fontWeight={600} fill={c.primaryText}>
        TF-IDF · SVD · XGB
      </text>
      <text x={236} y={50} fontFamily={FONT_FAMILIES.mono} fontSize={9} fill={c.primaryAccent}>
        → Manager
      </text>
      <text x={236} y={66} fontFamily={FONT_FAMILIES.mono} fontSize={9} fill={c.achievementAccent}>
        → Junior
      </text>
      <text x={236} y={82} fontFamily={FONT_FAMILIES.mono} fontSize={9} fill={c.secondaryText}>
        → Other
      </text>
    </g>
  );
}

function TransitNetwork({ theme }: { theme: Theme }): React.JSX.Element {
  const c = theme.colors;
  return (
    <g>
      {/* Secondary transit lines */}
      <path d="M 18 76 L 86 76 L 120 40 L 208 40" fill="none" stroke={c.border} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 48 22 L 86 62 L 86 86 L 166 86" fill="none" stroke={c.secondaryText} strokeWidth={1.8} strokeDasharray="4 3" opacity={0.65} />

      {/* Highlighted optimal journey */}
      <path
        d="M 18 30 L 66 30 L 104 70 L 180 70 L 210 38"
        fill="none"
        stroke={c.primaryAccent}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Station & interchange nodes */}
      <circle cx={18} cy={30} r={4.5} fill={c.primarySurface} stroke={c.primaryAccent} strokeWidth={2} />
      <circle cx={66} cy={30} r={4} fill={c.primaryAccent} />
      <circle cx={104} cy={70} r={5.5} fill={c.primarySurface} stroke={c.achievementAccent} strokeWidth={2.2} />
      <circle cx={180} cy={70} r={4} fill={c.primaryAccent} />
      <circle cx={210} cy={38} r={4.5} fill={c.primarySurface} stroke={c.primaryAccent} strokeWidth={2} />
      <circle cx={86} cy={76} r={3.5} fill={c.primarySurface} stroke={c.border} strokeWidth={1.8} />
      <circle cx={120} cy={40} r={3.5} fill={c.primarySurface} stroke={c.border} strokeWidth={1.8} />

      {/* Multilingual query badge panel */}
      <rect x={224} y={13} width={142} height={80} rx={6} fill={c.primarySurface} stroke={c.borderSubtle} strokeWidth={1} />
      <text x={236} y={32} fontFamily={FONT_FAMILIES.mono} fontSize={9.2} fontWeight={600} fill={c.primaryAccent}>
        MULTILINGUAL RAG
      </text>
      <text x={236} y={52} fontFamily={FONT_FAMILIES.sans} fontSize={10.8} fill={c.primaryText}>
        සිංහල · தமிழ் · EN
      </text>
      <text x={236} y={72} fontFamily={FONT_FAMILIES.mono} fontSize={8.5} fill={c.secondaryText}>
        Timetable + Live Rail
      </text>
    </g>
  );
}

function EdgeVisionScale({ theme }: { theme: Theme }): React.JSX.Element {
  const c = theme.colors;
  return (
    <g>
      {/* Vision frame */}
      <rect x={12} y={14} width={126} height={78} rx={5} fill={c.primarySurface} stroke={c.border} strokeWidth={1} />
      <path d="M 20 28 V 21 H 28 M 122 21 H 130 V 28 M 20 78 V 85 H 28 M 122 85 H 130 V 78" fill="none" stroke={c.mutedText} strokeWidth={1.2} />
      <rect x={34} y={31} width={56} height={44} rx={2} fill={c.primaryAccentSubtle} stroke={c.primaryAccent} strokeWidth={1.5} />
      <rect x={34} y={21} width={44} height={11} rx={2} fill={c.primaryAccent} />
      <text x={38} y={29} fontFamily={FONT_FAMILIES.mono} fontSize={7.8} fontWeight={600} fill={c.primarySurface}>
        PRODUCE
      </text>
      <circle cx={62} cy={53} r={11} fill="none" stroke={c.primaryAccent} strokeWidth={1.2} strokeDasharray="2 2" />

      {/* Connector to sensor */}
      <path d="M 138 53 H 158" fill="none" stroke={c.border} strokeWidth={1.4} />
      <polygon points="156,49.5 162,53 156,56.5" fill={c.primaryAccent} />

      {/* Load-cell weight module */}
      <rect x={164} y={24} width={86} height={58} rx={5} fill={c.primarySurface} stroke={c.border} strokeWidth={1} />
      <text x={207} y={42} textAnchor="middle" fontFamily={FONT_FAMILIES.mono} fontSize={9} fontWeight={600} fill={c.secondaryText}>
        LOAD CELL
      </text>
      <rect x={178} y={51} width={58} height={18} rx={3} fill={c.secondarySurface} stroke={c.borderSubtle} strokeWidth={1} />
      <text x={207} y={63} textAnchor="middle" fontFamily={FONT_FAMILIES.mono} fontSize={9.5} fontWeight={600} fill={c.primaryAccent}>
        0.00 kg
      </text>

      {/* Connector to billing */}
      <path d="M 250 53 H 272" fill="none" stroke={c.border} strokeWidth={1.4} />
      <polygon points="270,49.5 276,53 270,56.5" fill={c.primaryAccent} />

      {/* Automated billing output */}
      <rect x={278} y={18} width={86} height={70} rx={5} fill={c.primarySurface} stroke={c.primaryAccent} strokeWidth={1.2} />
      <text x={321} y={36} textAnchor="middle" fontFamily={FONT_FAMILIES.mono} fontSize={9} fontWeight={600} fill={c.primaryAccent}>
        EDGE BILL
      </text>
      <line x1={290} y1={44} x2={352} y2={44} stroke={c.borderSubtle} strokeWidth={1} />
      <line x1={290} y1={54} x2={340} y2={54} stroke={c.border} strokeWidth={2} strokeLinecap="round" />
      <line x1={290} y1={63} x2={346} y2={63} stroke={c.border} strokeWidth={2} strokeLinecap="round" />
      <line x1={290} y1={74} x2={352} y2={74} stroke={c.primaryAccent} strokeWidth={2.2} strokeLinecap="round" />
    </g>
  );
}

export function ProjectIllustration({
  kind,
  theme,
  x,
  y,
  width,
  height,
  metric,
}: ProjectIllustrationProps): React.JSX.Element {
  const c = theme.colors;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        x={0}
        y={0}
        width={width}
        height={height}
        rx={8}
        fill={c.secondarySurface}
        stroke={c.borderSubtle}
        strokeWidth={1}
      />
      {kind === 'swarm-gridworld' ? <SwarmGridworld theme={theme} metric={metric} /> : null}
      {kind === 'verification-graph' ? <VerificationGraph theme={theme} /> : null}
      {kind === 'nine-agent-hub' ? <NineAgentHub theme={theme} /> : null}
      {kind === 'speaker-waveform' ? <SpeakerWaveform theme={theme} /> : null}
      {kind === 'transit-network' ? <TransitNetwork theme={theme} /> : null}
      {kind === 'edge-vision-scale' ? <EdgeVisionScale theme={theme} /> : null}
    </g>
  );
}
