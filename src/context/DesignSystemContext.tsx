import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface ColorToken {
  name: string;
  value: string;
  description?: string;
}

export interface TypographyScale {
  name: string;
  size: string;
  lineHeight: string;
  fontWeight: string;
}

export interface SpacingToken {
  name: string;
  value: string;
}

export interface ShadowToken {
  name: string;
  value: string;
}

export interface DesignSystemState {
  brandName: string;
  vibeKeywords: string;
  colors: ColorToken[];
  typography: {
    primaryFont: string;
    secondaryFont: string;
    scale: TypographyScale[];
  };
  spacing: SpacingToken[];
  shadows: ShadowToken[];
}

interface DesignSystemContextType {
  designSystem: DesignSystemState;
  updateDesignSystem: (updates: Partial<DesignSystemState>) => void;
  updateColor: (index: number, newValue: string) => void;
  updateTypography: (updates: Partial<DesignSystemState['typography']>) => void;
  updateSpacing: (index: number, newValue: string) => void;
  updateShadow: (index: number, newValue: string) => void;
}

const DesignSystemContext = createContext<DesignSystemContextType | undefined>(undefined);

const defaultDesignSystem: DesignSystemState = {
  brandName: '',
  vibeKeywords: '',
  colors: [],
  typography: {
    primaryFont: 'Inter',
    secondaryFont: 'Playfair Display',
    scale: [],
  },
  spacing: [],
  shadows: [],
};

export const DesignSystemProvider = ({ children }: { children: ReactNode }) => {
  const [designSystem, setDesignSystem] = useState<DesignSystemState>(defaultDesignSystem);

  const updateDesignSystem = (updates: Partial<DesignSystemState>) => {
    setDesignSystem(prev => ({ ...prev, ...updates }));
  };

  const updateColor = (index: number, newValue: string) => {
    setDesignSystem(prev => ({
      ...prev,
      colors: prev.colors.map((color, i) => 
        i === index ? { ...color, value: newValue } : color
      ),
    }));
  };

  const updateTypography = (updates: Partial<DesignSystemState['typography']>) => {
    setDesignSystem(prev => ({
      ...prev,
      typography: { ...prev.typography, ...updates },
    }));
  };

  const updateSpacing = (index: number, newValue: string) => {
    setDesignSystem(prev => ({
      ...prev,
      spacing: prev.spacing.map((space, i) => 
        i === index ? { ...space, value: newValue } : space
      ),
    }));
  };

  const updateShadow = (index: number, newValue: string) => {
    setDesignSystem(prev => ({
      ...prev,
      shadows: prev.shadows.map((shadow, i) => 
        i === index ? { ...shadow, value: newValue } : shadow
      ),
    }));
  };

  return (
    <DesignSystemContext.Provider
      value={{
        designSystem,
        updateDesignSystem,
        updateColor,
        updateTypography,
        updateSpacing,
        updateShadow,
      }}
    >
      {children}
    </DesignSystemContext.Provider>
  );
};

export const useDesignSystem = () => {
  const context = useContext(DesignSystemContext);
  if (!context) {
    throw new Error('useDesignSystem must be used within DesignSystemProvider');
  }
  return context;
};
