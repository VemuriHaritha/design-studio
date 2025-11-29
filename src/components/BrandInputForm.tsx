import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Sparkles } from 'lucide-react';
import { useDesignSystem } from '@/context/DesignSystemContext';
import { generateDesignSystem } from '@/utils/generateDesignSystem';
import { useToast } from '@/hooks/use-toast';

export const BrandInputForm = () => {
  const [brandName, setBrandName] = useState('');
  const [vibeKeywords, setVibeKeywords] = useState('');
  const { updateDesignSystem } = useDesignSystem();
  const { toast } = useToast();

  const handleGenerate = () => {
    if (!brandName.trim()) {
      toast({
        title: 'Brand name required',
        description: 'Please enter a brand name to generate your design system.',
        variant: 'destructive',
      });
      return;
    }

    const newDesignSystem = generateDesignSystem(brandName, vibeKeywords);
    updateDesignSystem(newDesignSystem);
    
    toast({
      title: 'Design system generated!',
      description: 'Your custom design system is ready. Explore the tabs to see your tokens and components.',
    });
  };

  return (
    <div className="space-y-6 p-6 bg-card rounded-2xl border border-border shadow-lg">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-primary" />
          Generate Your System
        </h2>
        <p className="text-sm text-muted-foreground">
          Create a complete design system tailored to your brand
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="brand-name" className="text-sm font-medium">
            Brand Name
          </Label>
          <Input
            id="brand-name"
            placeholder="e.g., Acme Inc"
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
            className="h-11"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="vibe-keywords" className="text-sm font-medium">
            Vibe Keywords
          </Label>
          <Input
            id="vibe-keywords"
            placeholder="e.g., modern, playful, elegant"
            value={vibeKeywords}
            onChange={(e) => setVibeKeywords(e.target.value)}
            className="h-11"
          />
          <p className="text-xs text-muted-foreground">
            Try: playful, elegant, minimal, bold, natural, luxury
          </p>
        </div>

        <Button 
          onClick={handleGenerate} 
          className="w-full h-11 text-base font-semibold"
          size="lg"
        >
          <Sparkles className="w-4 h-4 mr-2" />
          Generate Design System
        </Button>
      </div>
    </div>
  );
};
