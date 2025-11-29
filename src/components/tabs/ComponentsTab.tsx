import { useState } from 'react';
import { useDesignSystem } from '@/context/DesignSystemContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Code2, Eye, Boxes } from 'lucide-react';

export const ComponentsTab = () => {
  const { designSystem } = useDesignSystem();
  const [showCode, setShowCode] = useState<string | null>(null);

  if (designSystem.colors.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-center">
        <Boxes className="w-16 h-16 text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold text-foreground mb-2">No components yet</h3>
        <p className="text-muted-foreground">Generate a design system to see your UI components</p>
      </div>
    );
  }

  const primaryColor = designSystem.colors.find(c => c.name === 'primary')?.value || 'hsl(193, 68%, 48%)';
  const secondaryColor = designSystem.colors.find(c => c.name === 'secondary')?.value || 'hsl(220, 14%, 96%)';

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">UI Components</h2>
        <p className="text-muted-foreground">Preview and export production-ready components</p>
      </div>

      {/* Buttons */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Buttons</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowCode(showCode === 'button' ? null : 'button')}
          >
            {showCode === 'button' ? <Eye className="w-4 h-4 mr-2" /> : <Code2 className="w-4 h-4 mr-2" />}
            {showCode === 'button' ? 'Hide Code' : 'View Code'}
          </Button>
        </div>
        
        <div className="p-8 bg-card rounded-xl border border-border">
          <div className="flex flex-wrap gap-4">
            <Button style={{ backgroundColor: primaryColor, color: 'white' }}>
              Primary Button
            </Button>
            <Button variant="secondary" style={{ backgroundColor: secondaryColor }}>
              Secondary Button
            </Button>
            <Button variant="outline" style={{ borderColor: primaryColor, color: primaryColor }}>
              Outline Button
            </Button>
            <Button variant="destructive">
              Destructive
            </Button>
          </div>
        </div>

        {showCode === 'button' && (
          <div className="bg-muted p-4 rounded-lg font-mono text-sm overflow-x-auto">
            <pre className="text-foreground">{`<Button variant="primary">Primary Button</Button>
<Button variant="secondary">Secondary Button</Button>
<Button variant="outline">Outline Button</Button>
<Button variant="destructive">Destructive</Button>`}</pre>
          </div>
        )}
      </div>

      {/* Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Cards</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowCode(showCode === 'card' ? null : 'card')}
          >
            {showCode === 'card' ? <Eye className="w-4 h-4 mr-2" /> : <Code2 className="w-4 h-4 mr-2" />}
            {showCode === 'card' ? 'Hide Code' : 'View Code'}
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6">
            <h4 className="text-lg font-semibold text-foreground mb-2">Card Title</h4>
            <p className="text-muted-foreground mb-4">
              This is a sample card component with consistent spacing and styling.
            </p>
            <Button size="sm" style={{ backgroundColor: primaryColor, color: 'white' }}>
              Learn More
            </Button>
          </Card>
          
          <Card className="p-6">
            <div className="w-full h-32 bg-muted rounded-lg mb-4" />
            <h4 className="text-lg font-semibold text-foreground mb-2">Image Card</h4>
            <p className="text-muted-foreground text-sm">
              Card with image placeholder and content below.
            </p>
          </Card>
        </div>

        {showCode === 'card' && (
          <div className="bg-muted p-4 rounded-lg font-mono text-sm overflow-x-auto">
            <pre className="text-foreground">{`<Card className="p-6">
  <h4 className="text-lg font-semibold mb-2">Card Title</h4>
  <p className="text-muted-foreground mb-4">
    Card content goes here...
  </p>
  <Button>Action</Button>
</Card>`}</pre>
          </div>
        )}
      </div>

      {/* Form Elements */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Form Elements</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowCode(showCode === 'form' ? null : 'form')}
          >
            {showCode === 'form' ? <Eye className="w-4 h-4 mr-2" /> : <Code2 className="w-4 h-4 mr-2" />}
            {showCode === 'form' ? 'Hide Code' : 'View Code'}
          </Button>
        </div>
        
        <div className="p-8 bg-card rounded-xl border border-border">
          <div className="max-w-md space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="Enter your email" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="Enter your password" />
            </div>
            <Button className="w-full" style={{ backgroundColor: primaryColor, color: 'white' }}>
              Submit
            </Button>
          </div>
        </div>

        {showCode === 'form' && (
          <div className="bg-muted p-4 rounded-lg font-mono text-sm overflow-x-auto">
            <pre className="text-foreground">{`<div className="space-y-4">
  <div className="space-y-2">
    <Label htmlFor="email">Email</Label>
    <Input id="email" type="email" />
  </div>
  <div className="space-y-2">
    <Label htmlFor="password">Password</Label>
    <Input id="password" type="password" />
  </div>
  <Button className="w-full">Submit</Button>
</div>`}</pre>
          </div>
        )}
      </div>
    </div>
  );
};
