'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, ScanLine, Globe, Database, BarChart3, Cpu, Layers, Microscope, Factory, ShoppingBasket, Trophy, Star, Zap, TrendingUp, Wand2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';

export default function Home() {
  const [year, setYear] = useState<number>(2025);
  const galleryImages = PlaceHolderImages.filter(p => p.id.startsWith('asset-image-') || p.id === 'visual-studio-output');

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const getTechnicalTitle = (hint: string) => {
    const firstWord = hint.split(' ')[0].toLowerCase();
    switch (firstWord) {
      case 'salad': return 'VEGETATIVE SPECTRAL MAPPING';
      case 'pasta': return 'STARCH MATRIX DECOMPOSITION';
      case 'cocktail': return 'LIQUID PHASE IDENTIFICATION';
      default: return 'MULTIVARIATE DIETARY DECOMPOSITION';
    }
  };

  const b2bCategories = [
    {
      title: 'CPG Synthetic Data',
      description: 'Generate thousands of labeled meal variants to train internal R&D models for new product development.',
      icon: Factory,
    },
    {
      title: 'Nutritional Compliance',
      description: 'Automated verification of dietary claims (Keto, Celiac, Diabetic) for massive food manufacturing pipelines.',
      icon: Microscope,
    },
    {
      title: 'Supply Chain Provenance',
      description: 'Visual breakdown of produce and raw ingredients to verify origin and freshness through visual AI markers.',
      icon: ShoppingBasket,
    },
    {
      title: 'Consumption Signals',
      description: 'Aggregate anonymized user dietary shifts to identify the next big "mass mover" in global food trends.',
      icon: Layers,
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <Cpu className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="font-headline text-2xl font-bold text-foreground">TopDownAI</span>
          </Link>
          <div className="flex items-center gap-6">
             <nav className="hidden md:flex items-center gap-8 text-base font-bold">
                <Link href="#" className="hover:text-primary transition-colors">Data Engine</Link>
                <Link href="#" className="hover:text-primary transition-colors">API Access</Link>
                <Link href="#" className="hover:text-primary transition-colors">Enterprise</Link>
            </nav>
            <Button size="lg" className="font-bold px-8 h-12 text-base shadow-lg shadow-primary/20" asChild>
                <Link href="/dashboard">
                Client Portal <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO COLOR BLOCK */}
        <section className="w-full py-16 md:py-24 bg-primary overflow-hidden">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid gap-16 lg:grid-cols-2 items-center max-w-7xl mx-auto">
                {/* HERO TEXT CARD */}
                <Card className="border-none shadow-2xl bg-background/95 backdrop-blur-sm h-fit overflow-hidden">
                  <CardContent className="p-10 md:p-14 lg:p-16 space-y-12 text-left">
                    <div className="space-y-8">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                            <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Headquartered in Singapore</span>
                        </div>
                        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline leading-[1.1] text-foreground">
                          Own the Data of Global Consumption
                        </h1>
                        <p className="max-w-2xl text-muted-foreground text-xl md:text-2xl leading-relaxed font-medium">
                          The enterprise-grade visual engine for CPG brands and food manufacturers. Utilize computer vision with high-fidelity labeled datasets to optimize procurement and shorten R&D cycles.
                        </p>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row flex-wrap gap-6">
                        <Button size="lg" className="h-14 px-10 text-xl font-bold shadow-2xl shadow-primary/20 w-full sm:w-auto" asChild>
                          <Link href="/visual-studio">
                            Launch Deployment Demo
                          </Link>
                        </Button>
                        <Button size="lg" variant="outline" className="h-14 px-10 text-xl border-primary text-primary hover:bg-primary/5 w-full sm:w-auto whitespace-nowrap font-bold">
                          Request API Credentials
                        </Button>
                    </div>

                    <div className="pt-10 flex flex-col sm:flex-row items-center gap-6 border-t border-primary/10">
                        <div className="flex items-center gap-4">
                            <Globe className="w-8 h-8 text-primary" />
                            <div className="flex flex-col">
                                <p className="text-sm font-bold uppercase tracking-[0.1em] text-foreground">Proudly Engineered in Singapore</p>
                                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">A Property of Eve Count Singapore</p>
                            </div>
                        </div>
                    </div>
                  </CardContent>
                </Card>
                 
                 {/* MOBILE MOCKUP SECTION */}
                 <div className="flex justify-center lg:justify-end">
                    <div className="relative w-[300px] h-[580px] md:w-[360px] md:h-[700px] bg-sidebar rounded-[3.5rem] border-[10px] border-sidebar-accent shadow-2xl overflow-hidden flex flex-col group scale-95 md:scale-100 origin-center transition-transform duration-500 hover:rotate-1">
                        {/* Notch */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-36 h-8 bg-sidebar-accent rounded-b-2xl z-20"></div>
                        
                        {/* Mock App UI */}
                        <div className="flex-1 bg-background p-8 flex flex-col gap-6 pt-16 text-foreground text-left">
                            <div className="flex justify-between items-center">
                                <div className="space-y-1.5">
                                    <p className="text-xs uppercase font-bold text-muted-foreground tracking-widest">Client Campaign</p>
                                    <h3 className="font-headline font-bold text-xl leading-tight">Artisan Bakery<br/>Summer Scan</h3>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                                    <Trophy className="w-5 h-5 text-primary" />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="flex justify-between text-sm font-bold">
                                    <span className="flex items-center gap-1.5"><Star className="w-4 h-4 fill-primary text-primary" /> 450 Points</span>
                                    <span className="text-muted-foreground">Goal: 500</span>
                                </div>
                                <Progress value={90} className="h-2.5" />
                                <p className="text-xs text-muted-foreground italic text-center">Scan 1 more Keto dish for a free sourdough!</p>
                            </div>

                            <div className="flex-1 flex flex-col items-center justify-center relative">
                                <Link href="/visual-studio" className="relative w-44 h-44 md:w-56 md:h-56 group/scanner">
                                    <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/40 group-hover/scanner:border-primary transition-all duration-300 group-hover/scanner:scale-105 group-hover/scanner:rotate-6"></div>
                                    <div className="absolute inset-4 rounded-full bg-muted/50 flex items-center justify-center scanner-animation-container overflow-hidden shadow-inner">
                                         <div className="absolute inset-0 scanner-animation"></div>
                                         <div className="text-center text-primary z-10">
                                            <ScanLine className="mx-auto h-16 w-16 md:h-20 md:w-20 opacity-80" />
                                            <p className="mt-3 font-bold text-xs uppercase tracking-[0.2em]">Tap to Scan</p>
                                         </div>
                                    </div>
                                </Link>
                                <div className="mt-6 flex flex-col items-center gap-2">
                                    <Zap className="w-4 h-4 text-primary animate-pulse" />
                                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em]">Real-Time Data Uplink</p>
                                </div>
                            </div>

                            <div className="bg-muted/30 p-5 rounded-3xl border border-dashed border-muted">
                                <p className="text-xs font-bold uppercase mb-2">How it works</p>
                                <p className="text-xs text-muted-foreground leading-relaxed">Scan your top-down meal flatlays. Our AI identifies dietary markers. You earn rewards, we get the data.</p>
                            </div>
                        </div>

                        {/* Home Indicator */}
                        <div className="h-1.5 w-28 bg-muted/30 mx-auto mb-4 rounded-full"></div>
                    </div>
                </div>
            </div>
          </div>
        </section>

        {/* INTELLIGENCE PIPELINE SECTION */}
        <section className="w-full py-24 bg-background border-y">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="text-center mb-20">
                    <h2 className="text-4xl font-bold font-headline mb-6 uppercase tracking-tighter lg:text-5xl">The Intelligence Pipeline</h2>
                    <p className="text-muted-foreground max-w-3xl mx-auto italic text-xl lg:text-2xl leading-relaxed">
                        How our Singapore-based computer vision transforms consumer activations into actionable market intelligence.
                    </p>
                </div>
                
                <div className="flex flex-col md:flex-row items-start justify-between gap-12 max-w-6xl mx-auto relative px-4 md:px-0">
                    <div className="absolute top-12 left-0 w-full h-1 bg-primary/20 -translate-y-1/2 hidden md:block z-0" />
                    
                    {/* Step 1 */}
                    <div className="flex flex-col items-center gap-6 relative z-10 bg-background md:px-6">
                        <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center shadow-2xl shadow-primary/30 ring-[12px] ring-background">
                            <ScanLine className="w-12 h-12 text-primary-foreground" />
                        </div>
                        <div className="text-center space-y-2">
                            <h4 className="font-bold text-xl uppercase tracking-widest">1. Capture</h4>
                            <p className="text-base text-muted-foreground max-w-[200px] leading-relaxed font-medium">Consumers capture meal flatlays via your gamified mobile interface.</p>
                        </div>
                    </div>

                    {/* Step 2 */}
                    <div className="flex flex-col items-center gap-6 relative z-10 bg-background md:px-6">
                        <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center shadow-2xl shadow-primary/30 ring-[12px] ring-background">
                            <Wand2 className="w-12 h-12 text-primary-foreground" />
                        </div>
                        <div className="text-center space-y-2">
                            <h4 className="font-bold text-xl uppercase tracking-widest">2. Process</h4>
                            <p className="text-base text-muted-foreground max-w-[200px] leading-relaxed font-medium">Our AI identifies ingredients, portions, and real-time dietary intent.</p>
                        </div>
                    </div>

                    {/* Step 3 */}
                    <div className="flex flex-col items-center gap-6 relative z-10 bg-background md:px-6">
                        <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center shadow-2xl shadow-primary/30 ring-[12px] ring-background">
                            <Database className="w-12 h-12 text-primary-foreground" />
                        </div>
                        <div className="text-center space-y-2">
                            <h4 className="font-bold text-xl uppercase tracking-widest">3. Structure</h4>
                            <p className="text-base text-muted-foreground max-w-[200px] leading-relaxed font-medium">Visual pixels are converted into high-fidelity JSON research objects.</p>
                        </div>
                    </div>

                    {/* Step 4 */}
                    <div className="flex flex-col items-center gap-6 relative z-10 bg-background md:px-6">
                        <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center shadow-2xl shadow-primary/30 ring-[12px] ring-background">
                            <TrendingUp className="w-12 h-12 text-primary-foreground" />
                        </div>
                        <div className="text-center space-y-2">
                            <h4 className="font-bold text-xl uppercase tracking-widest">4. Inform</h4>
                            <p className="text-base text-muted-foreground max-w-[200px] leading-relaxed font-medium">You receive aggregated market signals to inform global R&D and procurement cycles.</p>
                        </div>
                    </div>
                </div>

                <div className="mt-20 text-center max-w-4xl mx-auto p-12 rounded-[2rem] bg-muted/20 border border-dashed">
                    <p className="text-sm font-bold text-primary uppercase tracking-[0.4em] mb-4">The ROI of Intelligence</p>
                    <p className="text-xl text-muted-foreground leading-relaxed font-medium">
                        By capturing visual intent directly from your consumer base, we eliminate the 3-6 month lag time of traditional retail reporting. 
                        Every dollar spent on consumer activations feeds directly into your R&D data moat, reducing new product development and procurement forecasting cycles by up to 40%.
                    </p>
                </div>
            </div>
        </section>

        {/* B2B FOCUS CATEGORIES */}
        <section className="w-full py-24 md:py-32 bg-muted/30">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="text-center mb-20">
                    <h2 className="text-4xl font-bold font-headline mb-6 lg:text-5xl">Enterprise Data Vertical Solutions</h2>
                    <p className="text-muted-foreground max-w-3xl mx-auto text-xl lg:text-2xl leading-relaxed">
                        Engineered for the massive movers of food. We provide the substrate for the next generation of global nutritional science.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {b2bCategories.map((cat, i) => (
                        <div key={i} className="flex flex-col space-y-6 p-10 bg-background rounded-2xl border shadow-sm transition-all hover:shadow-xl hover:border-primary/50">
                            <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                                <cat.icon className="w-10 h-10 text-primary" />
                            </div>
                            <h3 className="text-2xl font-bold font-headline leading-tight">{cat.title}</h3>
                            <p className="text-lg text-muted-foreground leading-relaxed font-medium">
                                {cat.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* SAMPLE PROPRIETARY RESEARCH NODES */}
        <section className="w-full py-24 md:py-32 lg:py-40">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="flex flex-col items-center mb-20 text-center">
                    <h2 className="text-4xl font-bold tracking-tighter font-headline mb-6 lg:text-5xl">Proprietary Research Nodes</h2>
                    <p className="text-muted-foreground max-w-3xl text-xl lg:text-2xl leading-relaxed">
                        Explore the high-fidelity signals captured across our global deployment network. These visual assets inform the data moats of the world's leading CPG brands.
                    </p>
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                    {galleryImages.map((image) => (
                        <div key={image.id} className="relative aspect-square overflow-hidden rounded-2xl border-2 shadow-2xl bg-black group">
                            <Image 
                                src={image.imageUrl}
                                alt={image.description}
                                fill
                                className="object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-500"
                                data-ai-hint={image.imageHint}
                            />
                            {/* PERMANENT TECHNICAL LABEL */}
                            <div className="absolute top-4 left-4 px-4 py-2 bg-black/70 text-primary text-sm font-mono rounded backdrop-blur-md border border-primary/20 font-bold">
                                DATASET_{image.id.toUpperCase()}
                            </div>
                            
                            {/* PERMANENT HUD OVERLAY */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex flex-col justify-end p-8">
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                                        <span className="text-primary text-sm font-bold uppercase tracking-[0.2em]">Active Research Signal</span>
                                    </div>
                                    <h4 className="text-white font-headline text-2xl font-bold leading-tight">{getTechnicalTitle(image.imageHint)}</h4>
                                    <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/20">
                                        <div>
                                            <p className="text-xs text-white/60 uppercase font-bold tracking-widest">Format</p>
                                            <p className="text-xs text-white font-mono font-bold">image/heic</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-white/60 uppercase font-bold tracking-widest">Confidence</p>
                                            <p className="text-xs text-white font-mono font-bold">99.84%</p>
                                        </div>
                                    </div>
                                    <p className="text-xs text-white/40 font-mono mt-4 truncate uppercase tracking-tighter font-bold">
                                        ORG_ID: EVE_COUNT_SG_REF_001
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                 </div>
            </div>
        </section>

        {/* DETAILED ENTERPRISE FEATURES */}
        <section className="w-full py-28 border-t bg-background">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
                    <div className="flex flex-col items-center text-center space-y-8">
                        <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
                            <Database className="w-12 h-12 text-primary" />
                        </div>
                        <h3 className="text-2xl font-bold font-headline leading-tight">Verified Labeling</h3>
                        <p className="text-lg text-muted-foreground leading-relaxed max-w-xs font-medium">
                            Every scan is processed into a structured data object, mapping visual pixels to ingredients, allergens, and dietary intent.
                        </p>
                    </div>
                    <div className="flex flex-col items-center text-center space-y-8">
                        <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
                            <BarChart3 className="w-12 h-12 text-primary" />
                        </div>
                        <h3 className="text-2xl font-bold font-headline leading-tight">Enterprise Analytics</h3>
                        <p className="text-lg text-muted-foreground leading-relaxed max-w-xs font-medium">
                            Aggregate real-world dietary shifts. Track the rise of keto, celiac-compliance, and diabetic-friendly choices across demographics.
                        </p>
                    </div>
                    <div className="flex flex-col items-center text-center space-y-8">
                        <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
                            <Globe className="w-12 h-12 text-primary" />
                        </div>
                        <h3 className="text-2xl font-bold font-headline leading-tight">Global Compliance</h3>
                        <p className="text-lg text-muted-foreground leading-relaxed max-w-xs font-medium">
                            Built with Singaporean data rigor. Our ethical pipeline ensures HIPAA/GDPR aligned research outputs for global healthcare brands.
                        </p>
                    </div>
                </div>
            </div>
        </section>

      </main>

      <footer className="border-t py-24 bg-muted/40">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-24">
            <div className="space-y-8 text-left">
              <h4 className="font-headline font-bold text-2xl text-primary">Data Engine</h4>
              <ul className="space-y-5 text-lg text-muted-foreground font-medium">
                <li><Link href="#" className="hover:text-primary transition-colors">Labelled Datasets</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">API Docs</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Synthetic Models</Link></li>
              </ul>
            </div>
            <div className="space-y-8 text-left">
              <h4 className="font-headline font-bold text-2xl text-primary">B2B Solutions</h4>
              <ul className="space-y-5 text-lg text-muted-foreground font-medium">
                <li><Link href="#" className="hover:text-primary transition-colors">Health-Tech Integration</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">CPG Intelligence</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Clinical Research</Link></li>
              </ul>
            </div>
            <div className="space-y-8 text-left">
              <h4 className="font-headline font-bold text-2xl text-primary">Corporate</h4>
              <ul className="space-y-5 text-lg text-muted-foreground font-medium">
                <li><Link href="#" className="hover:text-primary transition-colors">About Us</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Eve Count Singapore</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Ethics Board</Link></li>
              </ul>
            </div>
            <div className="space-y-8 text-left">
              <h4 className="font-headline font-bold text-2xl text-primary">Governance</h4>
              <ul className="space-y-5 text-lg text-muted-foreground font-medium">
                <li><Link href="#" className="hover:text-primary transition-colors">Privacy Charter</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Data Transparency</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Terms</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t pt-12 flex flex-col md:flex-row justify-between items-start gap-12 text-muted-foreground">
            <div className="flex flex-col gap-4 text-left">
                <p className="text-xl font-bold">&copy; {year} TopDownAI. All rights reserved.</p>
                <p className="font-bold text-primary uppercase tracking-[0.3em] text-sm">A Property of Eve Count Singapore</p>
                <p className="mt-6 text-base opacity-80 max-w-lg leading-relaxed font-medium">
                    Operating out of Singapore, TopDownAI is committed to ethical data engineering and the advancement of nutritional science through visual AI.
                </p>
            </div>
            <div className="flex flex-col items-end gap-6">
                <div className="flex gap-8 items-center">
                    <Globe className="w-8 h-8" />
                    <span className="font-bold tracking-[0.2em] uppercase text-xl">HQ: SINGAPORE | Global API</span>
                </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
