import { FONT_FAMILIES, type TypeStyle } from '../design/typography.js';

export interface WrappedTextResult {
  lines: string[];
  truncated: boolean;
  maxLineWidth: number;
}

export interface TagPillPlacement {
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  row: number;
}

const NARROW_CHARS = new Set(['i', 'l', 'I', 'j', 't', 'f', 'r', '.', ',', ':', ';', '|', '!', "'", ' ']);
const WIDE_CHARS = new Set(['m', 'w', 'M', 'W', 'G', 'O', 'Q', 'D', 'H', 'N', 'U', '@', '%']);

/**
 * Estimates rendered width in pixels for proportional sans-serif or monospace SVG text.
 * Intentionally slightly conservative (+3%) so text never touches card borders.
 */
export function estimateTextWidth(text: string, style: Pick<TypeStyle, 'fontFamily' | 'fontSize' | 'fontWeight' | 'letterSpacing'>): number {
  if (!text) return 0;
  const isMono = style.fontFamily === FONT_FAMILIES.mono || style.fontFamily.includes('monospace');
  const weightBoost = style.fontWeight >= 600 ? 1.045 : 1.0;
  const spacing = style.letterSpacing ?? 0;

  if (isMono) {
    const charWidth = style.fontSize * 0.605 * weightBoost;
    return text.length * charWidth + Math.max(0, text.length - 1) * spacing;
  }

  let units = 0;
  for (const ch of text) {
    if (NARROW_CHARS.has(ch)) {
      units += 0.34;
    } else if (WIDE_CHARS.has(ch)) {
      units += 0.80;
    } else if (ch >= 'A' && ch <= 'Z') {
      units += 0.68;
    } else if (ch >= '0' && ch <= '9') {
      units += 0.56;
    } else if (ch === '—' || ch === '–') {
      units += 0.85;
    } else {
      units += 0.525;
    }
  }

  return units * style.fontSize * weightBoost * 1.03 + Math.max(0, text.length - 1) * spacing;
}

/**
 * Wraps text into lines that fit within `maxWidth` pixels.
 * When `maxLines` is exceeded, appends an ellipsis cleanly without overflowing.
 */
export function wrapText(
  text: string,
  maxWidth: number,
  style: Pick<TypeStyle, 'fontFamily' | 'fontSize' | 'fontWeight' | 'letterSpacing'>,
  maxLines?: number,
): WrappedTextResult {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) {
    return { lines: [], truncated: false, maxLineWidth: 0 };
  }

  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (estimateTextWidth(candidate, style) <= maxWidth || current === '') {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) {
    lines.push(current);
  }

  let truncated = false;
  if (maxLines !== undefined && lines.length > maxLines) {
    truncated = true;
    const clipped = lines.slice(0, maxLines);
    let last = clipped[maxLines - 1] ?? '';
    while (last.length > 1 && estimateTextWidth(`${last}…`, style) > maxWidth) {
      const spaceIdx = last.lastIndexOf(' ');
      last = spaceIdx > 0 ? last.slice(0, spaceIdx) : last.slice(0, -1);
    }
    clipped[maxLines - 1] = `${last.replace(/[.,;:\s]+$/, '')}…`;
    return {
      lines: clipped,
      truncated,
      maxLineWidth: Math.max(...clipped.map((l) => estimateTextWidth(l, style))),
    };
  }

  return {
    lines,
    truncated,
    maxLineWidth: Math.max(...lines.map((l) => estimateTextWidth(l, style))),
  };
}

/**
 * Computes flow-wrapped pill placements for compact technical tags.
 */
export function layoutTagPills(
  tags: readonly string[],
  startX: number,
  startY: number,
  maxWidth: number,
  style: Pick<TypeStyle, 'fontFamily' | 'fontSize' | 'fontWeight' | 'letterSpacing'>,
  options?: {
    horizontalPadding?: number;
    pillHeight?: number;
    gapX?: number;
    gapY?: number;
    maxRows?: number;
  },
): { placements: TagPillPlacement[]; totalHeight: number } {
  const padX = options?.horizontalPadding ?? 9;
  const pillHeight = options?.pillHeight ?? 22;
  const gapX = options?.gapX ?? 6;
  const gapY = options?.gapY ?? 6;
  const maxRows = options?.maxRows ?? 2;

  const placements: TagPillPlacement[] = [];
  let cursorX = startX;
  let cursorY = startY;
  let row = 0;

  for (const tag of tags) {
    const textW = estimateTextWidth(tag, style);
    const pillWidth = Math.ceil(textW + padX * 2);

    if (cursorX > startX && cursorX + pillWidth > startX + maxWidth) {
      row += 1;
      if (row >= maxRows) {
        break;
      }
      cursorX = startX;
      cursorY += pillHeight + gapY;
    }

    placements.push({
      label: tag,
      x: cursorX,
      y: cursorY,
      width: pillWidth,
      height: pillHeight,
      row,
    });
    cursorX += pillWidth + gapX;
  }

  const rowsUsed = placements.length === 0 ? 0 : (placements[placements.length - 1]?.row ?? 0) + 1;
  const totalHeight = rowsUsed === 0 ? 0 : rowsUsed * pillHeight + (rowsUsed - 1) * gapY;

  return { placements, totalHeight };
}
