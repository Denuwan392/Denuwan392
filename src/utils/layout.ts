import { layout, radii, spacing } from '../design/tokens.js';

export interface CardDimensions {
  width: number;
  height: number;
  padding: number;
  innerWidth: number;
  radius: number;
}

export function getProjectCardDimensions(): CardDimensions {
  const width = layout.cardWidth;
  const padding = layout.cardPadding;
  return {
    width,
    height: 356,
    padding,
    innerWidth: width - padding * 2,
    radius: radii.lg,
  };
}

export function getAchievementCardDimensions(): CardDimensions {
  const width = layout.cardWidth;
  const padding = 20;
  return {
    width,
    height: 122,
    padding,
    innerWidth: width - padding * 2,
    radius: radii.lg,
  };
}

export function getInterestCardDimensions(): CardDimensions {
  const width = layout.interestCardWidth;
  const padding = 20;
  return {
    width,
    height: 224,
    padding,
    innerWidth: width - padding * 2,
    radius: radii.lg,
  };
}

export function getContactCardDimensions(): CardDimensions {
  const width = layout.contactCardWidth;
  const padding = 16;
  return {
    width,
    height: 68,
    padding,
    innerWidth: width - padding * 2,
    radius: radii.md,
  };
}

export function getCollectionItemDimensions(): CardDimensions {
  const width = layout.cardWidth;
  const padding = 18;
  return {
    width,
    height: 108,
    padding,
    innerWidth: width - padding * 2,
    radius: radii.md,
  };
}

export { spacing, radii, layout };
