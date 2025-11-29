import { useDesignSystem } from '@/context/DesignSystemContext';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Palette } from 'lucide-react';

export const ColorTab = () => {
  const { designSystem, updateColor } = useDesignSystem();

  if (designSystem.colors.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-center">
        <Palette className="w-16 h-16 text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold text-foreground mb-2">No colors yet</h3>
        <p className="text-muted-foreground">Generate a design system to see your color palette</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Color Palette</h2>
        <p className="text-muted-foreground">Click on any color swatch to edit</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {designSystem.colors.map((color, index) => (
          <div key={color.name} className="space-y-3 p-4 bg-card rounded-xl border border-border hover:shadow-lg transition-all duration-300">
            <div className="flex items-center gap-3">
              <div className="relative group">
                <div
                  className="w-20 h-20 rounded-xl shadow-md border-2 border-border cursor-pointer transition-transform duration-200 hover:scale-105"
                  style={{ backgroundColor: color.value }}
                >
                  <Input
                    type="color"
                    value={color.value.startsWith('hsl') ? '#000000' : color.value}
                    onChange={(e) => updateColor(index, e.target.value)}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                </div>
              </div>
              <div className="flex-1">
                <Label className="text-sm font-semibold text-foreground">{color.name}</Label>
                <p className="text-xs text-muted-foreground font-mono mt-1">{color.value}</p>
                {color.description && (
                  <p className="text-xs text-muted-foreground mt-1">{color.description}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-muted/50 p-6 rounded-xl border border-border">
        <h3 className="text-lg font-semibold text-foreground mb-4">Color Tokens</h3>
        <div className="space-y-2 font-mono text-sm">
          {designSystem.colors.map(color => (
            <div key={color.name} className="flex items-center justify-between py-2 border-b border-border last:border-0">
              <code className="text-primary">--color-{color.name}</code>
              <code className="text-muted-foreground">{color.value}</code>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
