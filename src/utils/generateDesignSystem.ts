import { DesignSystemState, ColorToken, TypographyScale, SpacingToken, ShadowToken } from '@/context/DesignSystemContext';

// Helper to generate complementary colors based on vibe
const generateColorPalette = (brandName: string, vibeKeywords: string): ColorToken[] => {
  const vibes = vibeKeywords.toLowerCase();
  
  // Base color selection based on vibe
  let primaryHue = 210; // Default blue
  let secondaryHue = 280;
  let accentHue = 30;
  
  if (vibes.includes('playful') || vibes.includes('fun')) {
    primaryHue = 330; // Pink
    secondaryHue = 50; // Yellow
    accentHue = 190; // Cyan
  } else if (vibes.includes('elegant') || vibes.includes('luxury')) {
    primaryHue = 270; // Purple
    secondaryHue = 30; // Gold
    accentHue = 200; // Blue
  } else if (vibes.includes('natural') || vibes.includes('organic')) {
    primaryHue = 150; // Green
    secondaryHue = 40; // Earth
    accentHue = 200; // Sky
  } else if (vibes.includes('bold') || vibes.includes('energetic')) {
    primaryHue = 10; // Red
    secondaryHue = 280; // Purple
    accentHue = 180; // Cyan
  } else if (vibes.includes('minimal') || vibes.includes('clean')) {
    primaryHue = 220; // Blue
    secondaryHue = 200; // Light blue
    accentHue = 0; // Red accent
  }

  return [
    { name: 'primary', value: `hsl(${primaryHue}, 65%, 50%)`, description: 'Main brand color' },
    { name: 'primary-light', value: `hsl(${primaryHue}, 65%, 70%)`, description: 'Light variant' },
    { name: 'primary-dark', value: `hsl(${primaryHue}, 65%, 35%)`, description: 'Dark variant' },
    { name: 'secondary', value: `hsl(${secondaryHue}, 60%, 55%)`, description: 'Secondary brand color' },
    { name: 'secondary-light', value: `hsl(${secondaryHue}, 60%, 75%)`, description: 'Light variant' },
    { name: 'accent', value: `hsl(${accentHue}, 75%, 60%)`, description: 'Accent/CTA color' },
    { name: 'neutral-50', value: 'hsl(220, 14%, 98%)', description: 'Lightest neutral' },
    { name: 'neutral-100', value: 'hsl(220, 14%, 95%)', description: '' },
    { name: 'neutral-200', value: 'hsl(220, 13%, 91%)', description: '' },
    { name: 'neutral-300', value: 'hsl(220, 12%, 80%)', description: '' },
    { name: 'neutral-400', value: 'hsl(220, 10%, 65%)', description: '' },
    { name: 'neutral-500', value: 'hsl(220, 9%, 50%)', description: 'Mid neutral' },
    { name: 'neutral-600', value: 'hsl(220, 13%, 35%)', description: '' },
    { name: 'neutral-700', value: 'hsl(220, 15%, 25%)', description: '' },
    { name: 'neutral-800', value: 'hsl(220, 17%, 15%)', description: '' },
    { name: 'neutral-900', value: 'hsl(220, 20%, 10%)', description: 'Darkest neutral' },
  ];
};

// Font pairing recommendations
const generateFontPairing = (vibeKeywords: string): { primary: string; secondary: string } => {
  const vibes = vibeKeywords.toLowerCase();
  
  if (vibes.includes('playful') || vibes.includes('fun')) {
    return { primary: 'Poppins', secondary: 'Nunito' };
  } else if (vibes.includes('elegant') || vibes.includes('luxury')) {
    return { primary: 'Playfair Display', secondary: 'Cormorant' };
  } else if (vibes.includes('modern') || vibes.includes('tech')) {
    return { primary: 'Inter', secondary: 'JetBrains Mono' };
  } else if (vibes.includes('minimal') || vibes.includes('clean')) {
    return { primary: 'DM Sans', secondary: 'Space Grotesk' };
  } else if (vibes.includes('bold') || vibes.includes('energetic')) {
    return { primary: 'Bebas Neue', secondary: 'Oswald' };
  }
  
  return { primary: 'Inter', secondary: 'Merriweather' };
};

// Typography scale
const generateTypographyScale = (): TypographyScale[] => {
  return [
    { name: 'h1', size: '3.5rem', lineHeight: '1.2', fontWeight: '800' },
    { name: 'h2', size: '2.5rem', lineHeight: '1.3', fontWeight: '700' },
    { name: 'h3', size: '2rem', lineHeight: '1.4', fontWeight: '600' },
    { name: 'h4', size: '1.5rem', lineHeight: '1.4', fontWeight: '600' },
    { name: 'body-lg', size: '1.125rem', lineHeight: '1.6', fontWeight: '400' },
    { name: 'body-md', size: '1rem', lineHeight: '1.6', fontWeight: '400' },
    { name: 'body-sm', size: '0.875rem', lineHeight: '1.5', fontWeight: '400' },
    { name: 'caption', size: '0.75rem', lineHeight: '1.4', fontWeight: '400' },
  ];
};

// Spacing scale
const generateSpacingScale = (): SpacingToken[] => {
  return [
    { name: 'spacing-xs', value: '0.25rem' },
    { name: 'spacing-sm', value: '0.5rem' },
    { name: 'spacing-md', value: '1rem' },
    { name: 'spacing-lg', value: '1.5rem' },
    { name: 'spacing-xl', value: '2rem' },
    { name: 'spacing-2xl', value: '3rem' },
    { name: 'spacing-3xl', value: '4rem' },
  ];
};

// Shadow tokens
const generateShadowTokens = (): ShadowToken[] => {
  return [
    { name: 'shadow-xs', value: '0 1px 2px 0 rgb(0 0 0 / 0.05)' },
    { name: 'shadow-sm', value: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)' },
    { name: 'shadow-md', value: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' },
    { name: 'shadow-lg', value: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)' },
    { name: 'shadow-xl', value: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)' },
  ];
};

export const generateDesignSystem = (brandName: string, vibeKeywords: string): DesignSystemState => {
  const fonts = generateFontPairing(vibeKeywords);
  
  return {
    brandName,
    vibeKeywords,
    colors: generateColorPalette(brandName, vibeKeywords),
    typography: {
      primaryFont: fonts.primary,
      secondaryFont: fonts.secondary,
      scale: generateTypographyScale(),
    },
    spacing: generateSpacingScale(),
    shadows: generateShadowTokens(),
  };
};
