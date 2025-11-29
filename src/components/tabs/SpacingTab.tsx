import { useDesignSystem } from '@/context/DesignSystemContext';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Ruler, Box } from 'lucide-react';

export const SpacingTab = () => {
  const { designSystem, updateSpacing, updateShadow } = useDesignSystem();

  if (designSystem.spacing.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-center">
        <Ruler className="w-16 h-16 text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold text-foreground mb-2">No spacing yet</h3>
        <p className="text-muted-foreground">Generate a design system to see your spacing scale</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Spacing Scale */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Ruler className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-bold text-foreground">Spacing Scale</h2>
        </div>
        <p className="text-muted-foreground mb-6">Consistent spacing tokens for layouts and components</p>
        
        <div className="space-y-4">
          {designSystem.spacing.map((space, index) => (
            <div key={space.name} className="p-4 bg-card rounded-xl border border-border hover:shadow-lg transition-all duration-300">
              <div className="flex items-center gap-4 mb-3">
                <code className="text-sm font-mono text-primary font-semibold w-32">{space.name}</code>
                <Input
                  value={space.value}
                  onChange={(e) => updateSpacing(index, e.target.value)}
                  className="w-32 font-mono text-sm"
                />
              </div>
              <div className="flex items-center gap-4">
                <div 
                  className="h-10 bg-primary rounded transition-all duration-300"
                  style={{ width: space.value }}
                />
                <span className="text-xs text-muted-foreground font-mono">{space.value}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Shadow Tokens */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Box className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-bold text-foreground">Shadow Tokens</h2>
        </div>
        <p className="text-muted-foreground mb-6">Elevation and depth using shadow tokens</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {designSystem.shadows.map((shadow, index) => (
            <div key={shadow.name} className="space-y-3">
              <div className="p-6 bg-card rounded-xl border border-border">
                <Label className="text-sm font-medium text-muted-foreground mb-2 block">{shadow.name}</Label>
                <div 
                  className="w-full h-24 bg-background rounded-lg flex items-center justify-center"
                  style={{ boxShadow: shadow.value }}
                >
                  <span className="text-sm font-medium text-foreground">Preview</span>
                </div>
              </div>
              <Input
                value={shadow.value}
                onChange={(e) => updateShadow(index, e.target.value)}
                className="font-mono text-xs"
              />
            </div>
          ))}
        </div>
      </div>

      {/* CSS Variables Preview */}
      <div className="bg-muted/50 p-6 rounded-xl border border-border">
        <h3 className="text-lg font-semibold text-foreground mb-4">CSS Variables</h3>
        <div className="space-y-4">
          <div>
            <h4 className="text-sm font-medium text-muted-foreground mb-2">Spacing</h4>
            <div className="space-y-1 font-mono text-sm">
              {designSystem.spacing.map(space => (
                <div key={space.name} className="flex items-center justify-between py-1">
                  <code className="text-primary">--{space.name}</code>
                  <code className="text-muted-foreground">{space.value}</code>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-medium text-muted-foreground mb-2">Shadows</h4>
            <div className="space-y-1 font-mono text-xs">
              {designSystem.shadows.map(shadow => (
                <div key={shadow.name} className="py-1">
                  <code className="text-primary">--{shadow.name}</code>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
