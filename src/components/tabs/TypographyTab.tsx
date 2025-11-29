import { useDesignSystem } from '@/context/DesignSystemContext';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Type } from 'lucide-react';

export const TypographyTab = () => {
  const { designSystem, updateTypography } = useDesignSystem();

  if (designSystem.typography.scale.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-center">
        <Type className="w-16 h-16 text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold text-foreground mb-2">No typography yet</h3>
        <p className="text-muted-foreground">Generate a design system to see your typography scale</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Typography</h2>
        <p className="text-muted-foreground">Font pairing and type scale for your design system</p>
      </div>

      {/* Font Pairing */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3 p-6 bg-card rounded-xl border border-border">
          <Label className="text-sm font-medium text-muted-foreground">Primary Font</Label>
          <Input
            value={designSystem.typography.primaryFont}
            onChange={(e) => updateTypography({ primaryFont: e.target.value })}
            className="text-lg font-semibold"
          />
          <div className="pt-4" style={{ fontFamily: designSystem.typography.primaryFont }}>
            <p className="text-3xl font-bold">The quick brown fox</p>
            <p className="text-sm text-muted-foreground mt-2">Used for headings and emphasis</p>
          </div>
        </div>

        <div className="space-y-3 p-6 bg-card rounded-xl border border-border">
          <Label className="text-sm font-medium text-muted-foreground">Secondary Font</Label>
          <Input
            value={designSystem.typography.secondaryFont}
            onChange={(e) => updateTypography({ secondaryFont: e.target.value })}
            className="text-lg font-semibold"
          />
          <div className="pt-4" style={{ fontFamily: designSystem.typography.secondaryFont }}>
            <p className="text-3xl font-bold">The quick brown fox</p>
            <p className="text-sm text-muted-foreground mt-2">Used for body text and details</p>
          </div>
        </div>
      </div>

      {/* Type Scale */}
      <div className="bg-card rounded-xl border border-border p-6">
        <h3 className="text-lg font-semibold text-foreground mb-6">Type Scale</h3>
        <div className="space-y-6">
          {designSystem.typography.scale.map((type) => (
            <div key={type.name} className="flex items-center gap-6 pb-6 border-b border-border last:border-0">
              <div className="w-32">
                <code className="text-sm font-mono text-primary">{type.name}</code>
              </div>
              <div className="flex-1">
                <p 
                  className="text-foreground"
                  style={{ 
                    fontSize: type.size, 
                    lineHeight: type.lineHeight,
                    fontWeight: type.fontWeight,
                    fontFamily: type.name.startsWith('h') ? designSystem.typography.primaryFont : designSystem.typography.secondaryFont
                  }}
                >
                  The quick brown fox jumps
                </p>
              </div>
              <div className="text-right text-sm text-muted-foreground font-mono space-y-1">
                <div>{type.size}</div>
                <div>LH: {type.lineHeight}</div>
                <div>FW: {type.fontWeight}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
