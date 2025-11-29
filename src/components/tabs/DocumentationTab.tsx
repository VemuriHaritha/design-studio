import { useDesignSystem } from '@/context/DesignSystemContext';
import { Card } from '@/components/ui/card';
import { FileText, Palette, Type, Ruler, Boxes } from 'lucide-react';

export const DocumentationTab = () => {
  const { designSystem } = useDesignSystem();

  if (designSystem.colors.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-center">
        <FileText className="w-16 h-16 text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold text-foreground mb-2">No documentation yet</h3>
        <p className="text-muted-foreground">Generate a design system to see your documentation</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in max-w-4xl">
      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-4xl font-bold text-foreground">{designSystem.brandName} Design System</h1>
        <p className="text-lg text-muted-foreground">
          Complete design documentation with colors, typography, spacing, and components.
        </p>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="font-medium">Vibe:</span>
          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full">{designSystem.vibeKeywords}</span>
        </div>
      </div>

      {/* Brand Overview */}
      <Card className="p-6">
        <h2 className="text-2xl font-bold text-foreground mb-4">Brand Overview</h2>
        <div className="space-y-2 text-foreground">
          <p><span className="font-semibold">Brand Name:</span> {designSystem.brandName}</p>
          <p><span className="font-semibold">Style Keywords:</span> {designSystem.vibeKeywords}</p>
          <p className="text-muted-foreground mt-4">
            This design system provides a consistent visual language for {designSystem.brandName}, 
            ensuring cohesive user experiences across all touchpoints.
          </p>
        </div>
      </Card>

      {/* Color Palette */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Palette className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-bold text-foreground">Color Palette</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          {designSystem.colors.slice(0, 8).map(color => (
            <div key={color.name} className="space-y-2">
              <div 
                className="h-20 rounded-lg border border-border"
                style={{ backgroundColor: color.value }}
              />
              <div>
                <p className="text-sm font-semibold text-foreground">{color.name}</p>
                <p className="text-xs font-mono text-muted-foreground">{color.value}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 p-4 bg-muted/50 rounded-lg">
          <h3 className="font-semibold text-foreground mb-2">Usage Guidelines</h3>
          <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
            <li>Primary colors for main brand elements and CTAs</li>
            <li>Secondary colors for supporting UI elements</li>
            <li>Neutral scale for text, backgrounds, and borders</li>
            <li>Maintain WCAG AA contrast ratios for accessibility</li>
          </ul>
        </div>
      </Card>

      {/* Typography */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Type className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-bold text-foreground">Typography</h2>
        </div>
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Font Pairing</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground mb-2">Primary Font</p>
                <p className="text-2xl font-bold" style={{ fontFamily: designSystem.typography.primaryFont }}>
                  {designSystem.typography.primaryFont}
                </p>
                <p className="text-xs text-muted-foreground mt-2">For headings and emphasis</p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground mb-2">Secondary Font</p>
                <p className="text-2xl font-bold" style={{ fontFamily: designSystem.typography.secondaryFont }}>
                  {designSystem.typography.secondaryFont}
                </p>
                <p className="text-xs text-muted-foreground mt-2">For body text</p>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Type Scale</h3>
            <div className="space-y-3">
              {designSystem.typography.scale.slice(0, 5).map(type => (
                <div key={type.name} className="flex items-baseline gap-4 pb-3 border-b border-border">
                  <code className="text-sm font-mono text-primary w-24">{type.name}</code>
                  <span className="text-muted-foreground text-sm">{type.size}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Spacing */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Ruler className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-bold text-foreground">Spacing Scale</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {designSystem.spacing.map(space => (
            <div key={space.name} className="space-y-2">
              <code className="text-sm font-mono text-primary">{space.name}</code>
              <div 
                className="h-4 bg-primary rounded"
                style={{ width: space.value }}
              />
              <p className="text-xs text-muted-foreground">{space.value}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Components */}
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <Boxes className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-bold text-foreground">Components</h2>
        </div>
        <div className="space-y-4">
          <p className="text-muted-foreground">
            The component library includes:
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-foreground">
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full" />
              Button (primary, secondary, outline)
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full" />
              Card
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full" />
              Input & Label
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full" />
              Navigation Bar
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full" />
              Modal Dialog
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full" />
              Form Field
            </li>
          </ul>
          <p className="text-sm text-muted-foreground pt-4">
            All components are built with Tailwind CSS and React, fully typed with TypeScript.
          </p>
        </div>
      </Card>

      {/* Usage Notes */}
      <Card className="p-6 bg-primary/5 border-primary/20">
        <h2 className="text-2xl font-bold text-foreground mb-4">Getting Started</h2>
        <div className="space-y-3 text-foreground">
          <p>To use this design system in your project:</p>
          <ol className="list-decimal list-inside space-y-2 text-sm">
            <li>Export the design system as a ZIP file</li>
            <li>Import the tokens.json file into your project</li>
            <li>Copy component code from the components folder</li>
            <li>Customize and extend as needed for your use case</li>
          </ol>
          <p className="text-sm text-muted-foreground pt-4">
            This design system was generated by DesignSeed and is ready to use in production.
          </p>
        </div>
      </Card>
    </div>
  );
};
