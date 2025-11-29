import { DesignSystemProvider } from '@/context/DesignSystemContext';
import { BrandInputForm } from '@/components/BrandInputForm';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ColorTab } from '@/components/tabs/ColorTab';
import { TypographyTab } from '@/components/tabs/TypographyTab';
import { SpacingTab } from '@/components/tabs/SpacingTab';
import { ComponentsTab } from '@/components/tabs/ComponentsTab';
import { DocumentationTab } from '@/components/tabs/DocumentationTab';
import { Button } from '@/components/ui/button';
import { Download, Sparkles } from 'lucide-react';
import { useDesignSystem } from '@/context/DesignSystemContext';
import { exportDesignSystem } from '@/utils/exportZip';
import { useToast } from '@/hooks/use-toast';

const MainContent = () => {
  const { designSystem } = useDesignSystem();
  const { toast } = useToast();

  const handleExport = async () => {
    if (designSystem.colors.length === 0) {
      toast({
        title: 'Nothing to export',
        description: 'Please generate a design system first.',
        variant: 'destructive',
      });
      return;
    }

    try {
      await exportDesignSystem(designSystem);
      toast({
        title: 'Export successful!',
        description: 'Your design system has been downloaded as a ZIP file.',
      });
    } catch (error) {
      toast({
        title: 'Export failed',
        description: 'There was an error exporting your design system.',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">DesignSeed</h1>
                <p className="text-xs text-muted-foreground">Generate complete design systems</p>
              </div>
            </div>
            <Button 
              onClick={handleExport}
              className="gap-2"
              size="lg"
            >
              <Download className="w-4 h-4" />
              Export as ZIP
            </Button>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Sidebar - Input Form */}
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="sticky top-24">
              <BrandInputForm />
            </div>
          </aside>

          {/* Right Panel - Tabs */}
          <main className="lg:col-span-8 xl:col-span-9">
            <Tabs defaultValue="colors" className="w-full">
              <TabsList className="grid w-full grid-cols-5 mb-8 h-auto p-1 bg-card border border-border">
                <TabsTrigger value="colors" className="text-sm py-3">Colors</TabsTrigger>
                <TabsTrigger value="typography" className="text-sm py-3">Typography</TabsTrigger>
                <TabsTrigger value="spacing" className="text-sm py-3">Spacing</TabsTrigger>
                <TabsTrigger value="components" className="text-sm py-3">Components</TabsTrigger>
                <TabsTrigger value="docs" className="text-sm py-3">Docs</TabsTrigger>
              </TabsList>

              <div className="bg-card rounded-2xl border border-border p-8 min-h-[600px]">
                <TabsContent value="colors" className="mt-0">
                  <ColorTab />
                </TabsContent>
                <TabsContent value="typography" className="mt-0">
                  <TypographyTab />
                </TabsContent>
                <TabsContent value="spacing" className="mt-0">
                  <SpacingTab />
                </TabsContent>
                <TabsContent value="components" className="mt-0">
                  <ComponentsTab />
                </TabsContent>
                <TabsContent value="docs" className="mt-0">
                  <DocumentationTab />
                </TabsContent>
              </div>
            </Tabs>
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border mt-20 py-8">
        <div className="container mx-auto px-6 text-center text-sm text-muted-foreground">
          <p>Built with ❤️ by DesignSeed • Generate beautiful design systems in seconds</p>
        </div>
      </footer>
    </div>
  );
};

const Index = () => {
  return (
    <DesignSystemProvider>
      <MainContent />
    </DesignSystemProvider>
  );
};

export default Index;
