import React from 'react';
import type { ContactLinkItem } from '../data/profile.js';
import type { Theme } from '../design/themes.js';
import { typography } from '../design/typography.js';
import { ArrowUpRightIcon, ContactGlyph } from '../utils/icons.js';
import { getContactCardDimensions } from '../utils/layout.js';
import { wrapText } from '../utils/textWrap.js';

export interface ContactLinksProps {
  contact: ContactLinkItem;
  theme: Theme;
}

export function ContactLinks({ contact, theme }: ContactLinksProps): React.JSX.Element {
  const c = theme.colors;
  const dims = getContactCardDimensions();
  const handleStyle = { ...typography.cardMeta, fontSize: 9.8 };
  const handleText = wrapText(contact.handle, dims.width - 66, handleStyle, 1).lines[0] ?? contact.handle;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${dims.width} ${dims.height + 8}`}
      role="img"
      aria-label={`${contact.label}: ${contact.handle}`}
    >
      <title>{`${contact.label} — ${contact.handle}`}</title>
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

      <rect
        x={12}
        y={16}
        width={34}
        height={34}
        rx={6}
        fill={c.secondarySurface}
        stroke={c.borderSubtle}
        strokeWidth={1}
      />
      <ContactGlyph kind={contact.id} x={20} y={24} size={18} color={c.primaryAccent} />

      <text
        x={54}
        y={30}
        fontFamily={typography.smallLabel.fontFamily}
        fontSize={13.5}
        fontWeight={600}
        fill={c.primaryText}
      >
        {contact.label}
      </text>
      <text
        x={54}
        y={47}
        fontFamily={handleStyle.fontFamily}
        fontSize={handleStyle.fontSize}
        fill={c.secondaryText}
      >
        {handleText}
      </text>

      <ArrowUpRightIcon x={dims.width - 23} y={13} size={12.5} color={c.mutedText} />
    </svg>
  );
}
