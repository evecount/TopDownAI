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
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <Cpu className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-headline text-lg font-bold text-foreground">TopDownAI</span>
          </Link>
          <div className="flex items-center gap-4">
             <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                <Link href="#" className="hover:text-primary transition-colors">Data Engine</Link>
                <Link href="#" className="hover:text-primary transition-colors">API Access</Link>
                <Link href="#" className="hover:text-primary transition-colors">Enterprise</Link>
            </nav>
            <Button asChild>
                <Link href="/dashboard">
                Client Portal <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO COLOR BLOCK */}
        <section className="w-full py-12 md:py-20 bg-primary overflow-hidden">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid gap-12 lg:grid-cols-2 items-center max-w-6xl mx-auto">
                {/* HERO TEXT CARD */}
                <Card className="border-none shadow-2xl bg-background/95 backdrop-blur-sm h-fit overflow-hidden">
                  <CardContent className="p-8 md:p-12 lg:p-14 space-y-8">
                    <div className="space-y-4">
                        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline leading-[1.1] text-foreground text-left">
                          Own the Data of Global Consumption
                        </h1>
                        <p className="max-w-lg text-muted-foreground text-sm md:text-base leading-relaxed text-left">
                          The enterprise-grade visual engine for CPG brands and food manufacturers. Utilize computer vision with high-fidelity labeled datasets to optimize procurement and shorten R&D cycles.
                        </p>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row flex-wrap gap-4">
                        <Button size="lg" className="font-bold shadow-lg shadow-primary/20 w-full sm:w-auto" asChild>
                          <Link href="/visual-studio">
                            Launch Deployment Demo
                          </Link>
                        </Button>
                        <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/5 w-full sm:w-auto whitespace-nowrap">
                          Request API Credentials
                        </Button>
                    </div>

                    <div className="pt-4 flex items-center gap-4 border-t border-primary/10">
                        <div className="flex -space-x-2">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-muted overflow-hidden">
                                    <Image src={`https://picsum.photos/seed/${i}/100/100`} alt="User" width={32} height={32} />
                                </div>
                            ))}
                        </div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                            Trusted by 12+ Fortune 500 Food Partners
                        </p>
                    </div>
                  </CardContent>
                </Card>
                 
                 {/* MOBILE MOCKUP SECTION */}
                 <div className="flex justify-center lg:justify-end">
                    <div className="relative w-[280px] h-[500px] md:w-[320px] md:h-[620px] bg-sidebar rounded-[3rem] border-8 border-sidebar-accent shadow-2xl overflow-hidden flex flex-col group scale-95 md:scale-100 origin-center transition-transform duration-500 hover:rotate-1">
                        {/* Notch */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-sidebar-accent rounded-b-xl z-20"></div>
                        
                        {/* Mock App UI */}
                        <div className="flex-1 bg-background p-6 flex flex-col gap-5 pt-12 text-foreground">
                            <div className="flex justify-between items-center">
                                <div className="space-y-1">
                                    <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest text-left">Client Campaign</p>
                                    <h3 className="font-headline font-bold text-base leading-tight text-left">Artisan Bakery<br/>Summer Scan</h3>
                                </div>
                                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                                    <Trophy className="w-4 h-4 text-primary" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between text-xs font-bold">
                                    <span className="flex items-center gap-1"><Star className="w-3 h-3 fill-primary text-primary" /> 450 Points</span>
                                    <span className="text-muted-foreground text-right">Goal: 500</span>
                                </div>
                                <Progress value={90} className="h-1.5" />
                                <p className="text-[9px] text-muted-foreground italic text-center">Scan 1 more Keto dish for a free sourdough!</p>
                            </div>

                            <div className="flex-1 flex flex-col items-center justify-center relative">
                                <Link href="/visual-studio" className="relative w-36 h-36 md:w-44 md:h-44 group/scanner">
                                    <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/40 group-hover/scanner:border-primary transition-all duration-300 group-hover/scanner:scale-105 group-hover/scanner:rotate-6"></div>
                                    <div className="absolute inset-3 rounded-full bg-muted/50 flex items-center justify-center scanner-animation-container overflow-hidden shadow-inner">
                                         <div className="absolute inset-0 scanner-animation"></div>
                                         <div className="text-center text-primary z-10">
                                            <ScanLine className="mx-auto h-12 w-12 md:h-16 md:w-16 opacity-80" />
                                            <p className="mt-2 font-bold text-[10px] uppercase tracking-widest">Tap to Scan</p>
                                         </div>
                                    </div>
                                </Link>
                                <div className="mt-4 flex flex-col items-center gap-1">
                                    <Zap className="w-3 h-3 text-primary animate-pulse" />
                                    <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Real-Time Data Uplink</p>
                                </div>
                            </div>

                            <div className="bg-muted/30 p-4 rounded-2xl border border-dashed border-muted">
                                <p className="text-[9px] font-bold uppercase mb-1 text-left">How it works</p>
                                <p className="text-[9px] text-muted-foreground text-left leading-relaxed">Scan your top-down meal flatlays. Our AI identifies dietary markers. You earn rewards, we get the data.</p>
                            </div>
                        </div>

                        {/* Home Indicator */}
                        <div className="h-1.5 w-24 bg-muted/30 mx-auto mb-3 rounded-full"></div>
                    </div>
                </div>
            </div>
          </div>
        </section>

        {/* INTELLIGENCE PIPELINE SECTION */}
        <section className="w-full py-16 bg-background border-y">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline mb-4 uppercase tracking-tighter">The Intelligence Pipeline</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto italic text-sm">
                        How your consumer activations transform into actionable B2B market intelligence.
                    </p>
                </div>
                
                <div className="flex flex-col md:flex-row items-start justify-between gap-8 max-w-5xl mx-auto relative px-4 md:px-0">
                    {/* Decorative Line (Desktop Only) */}
                    <div className="absolute top-10 left-0 w-full h-0.5 bg-primary/20 -translate-y-1/2 hidden md:block z-0" />
                    
                    {/* Step 1 */}
                    <div className="flex flex-col items-center gap-4 relative z-10 bg-background md:px-4">
                        <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center shadow-xl shadow-primary/20 ring-8 ring-background">
                            <ScanLine className="w-10 h-10 text-primary-foreground" />
                        </div>
                        <div className="text-center">
                            <h4 className="font-bold text-sm uppercase tracking-widest mb-1">1. Capture</h4>
                            <p className="text-[11px] text-muted-foreground max-w-[140px] leading-relaxed">Consumers capture meal flatlays via your gamified mobile interface.</p>
                        </div>
                    </div>

                    {/* Step 2 */}
                    <div className="flex flex-col items-center gap-4 relative z-10 bg-background md:px-4">
                        <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center shadow-xl shadow-primary/20 ring-8 ring-background">
                            <Wand2 className="w-10 h-10 text-primary-foreground" />
                        </div>
                        <div className="text-center">
                            <h4 className="font-bold text-sm uppercase tracking-widest mb-1">2. Process</h4>
                            <p className="text-[11px] text-muted-foreground max-w-[140px] leading-relaxed">Our AI identifies ingredients, portions, and real-time dietary intent.</p>
                        </div>
                    </div>

                    {/* Step 3 */}
                    <div className="flex flex-col items-center gap-4 relative z-10 bg-background md:px-4">
                        <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center shadow-xl shadow-primary/20 ring-8 ring-background">
                            <Database className="w-10 h-10 text-primary-foreground" />
                        </div>
                        <div className="text-center">
                            <h4 className="font-bold text-sm uppercase tracking-widest mb-1">3. Structure</h4>
                            <p className="text-[11px] text-muted-foreground max-w-[140px] leading-relaxed">Visual pixels are converted into high-fidelity JSON research objects.</p>
                        </div>
                    </div>

                    {/* Step 4 */}
                    <div className="flex flex-col items-center gap-4 relative z-10 bg-background md:px-4">
                        <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center shadow-xl shadow-primary/20 ring-8 ring-background">
                            <TrendingUp className="w-10 h-10 text-primary-foreground" />
                        </div>
                        <div className="text-center">
                            <h4 className="font-bold text-sm uppercase tracking-widest mb-1">4. Inform</h4>
                            <p className="text-[11px] text-muted-foreground max-w-[140px] leading-relaxed">You receive aggregated market signals to inform global R&D and procurement cycles.</p>
                        </div>
                    </div>
                </div>

                <div className="mt-16 text-center max-w-3xl mx-auto p-8 rounded-2xl bg-muted/20 border border-dashed text-left md:text-center">
                    <p className="text-xs font-bold text-primary uppercase tracking-[0.3em] mb-3">The ROI of Intelligence</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                        By capturing visual intent directly from your consumer base, we eliminate the 3-6 month lag time of traditional retail reporting. 
                        Every dollar spent on consumer activations feeds directly into your R&D data moat, reducing new product development and procurement forecasting cycles by up to 40%.
                    </p>
                </div>
            </div>
        </section>

        {/* B2B FOCUS CATEGORIES */}
        <section className="w-full py-12 md:py-20 bg-muted/30">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline mb-4">Enterprise Data Vertical Solutions</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Engineered for the massive movers of food. We provide the substrate for the next generation of global nutritional science.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {b2bCategories.map((cat, i) => (
                        <div key={i} className="flex flex-col space-y-4 p-6 bg-background rounded-xl border shadow-sm transition-all hover:shadow-md hover:border-primary/50">
                            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                                <cat.icon className="w-6 h-6 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold font-headline">{cat.title}</h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                {cat.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* SAMPLE HIGH-FIDELITY OUTPUTS */}
        <section className="w-full py-12 md:py-20 lg:py-24">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="flex flex-col items-center mb-12 text-center">
                    <h2 className="text-3xl font-bold tracking-tighter font-headline mb-4">Sample High-Fidelity Outputs</h2>
                    <p className="text-muted-foreground max-w-2xl">
                        Review our library of synthetic and corrected nutritional labels. These assets are used by R&D teams to train proprietary health models.
                    </p>
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {galleryImages.map((image) => (
                        <div key={image.id} className="relative aspect-square overflow-hidden rounded-xl group border-2 shadow-lg bg-black">
                            <Image 
                                src={image.imageUrl}
                                alt={image.description}
                                fill
                                className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:opacity-60"
                                data-ai-hint={image.imageHint}
                            />
                            {/* PERMANENT TECHNICAL LABEL */}
                            <div className="absolute top-2 left-2 px-2 py-1 bg-black/70 text-primary text-[10px] font-mono rounded backdrop-blur-md">
                                DATASET_{image.id.toUpperCase()}
                            </div>
                            
                            {/* HOVER HUD OVERLAY */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6">
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                        <span className="text-primary text-xs font-bold uppercase tracking-widest">Active Research Node</span>
                                    </div>
                                    <h4 className="text-white font-headline text-lg font-bold">{image.imageHint.split(' ')[0].toUpperCase()} ANALYSIS</h4>
                                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/20">
                                        <div>
                                            <p className="text-[10px] text-white/60 uppercase">Mime-Type</p>
                                            <p className="text-xs text-white font-mono">image/heic</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] text-white/60 uppercase">Confidence</p>
                                            <p className="text-xs text-white font-mono">99.84%</p>
                                        </div>
                                    </div>
                                    <p className="text-[10px] text-white/40 font-mono mt-2 truncate">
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
        <section className="w-full py-12 md:py-20 border-t">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="flex flex-col items-center text-center space-y-4">
                        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                            <Database className="w-8 h-8 text-primary" />
                        </div>
                        <h3 className="text-xl font-bold font-headline">Verified Labeling</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Every scan is processed into a structured data object, mapping visual pixels to ingredients, allergens, and dietary intent.
                        </p>
                    </div>
                    <div className="flex flex-col items-center text-center space-y-4">
                        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                            <BarChart3 className="w-8 h-8 text-primary" />
                        </div>
                        <h3 className="text-xl font-bold font-headline">Enterprise Analytics</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Aggregate real-world dietary shifts. Track the rise of keto, celiac-compliance, and diabetic-friendly choices across demographics.
                        </p>
                    </div>
                    <div className="flex flex-col items-center text-center space-y-4">
                        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                            <Globe className="w-8 h-8 text-primary" />
                        </div>
                        <h3 className="text-xl font-bold font-headline">Global Compliance</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Built with Singaporean data rigor. Our ethical pipeline ensures HIPAA/GDPR aligned research outputs for global healthcare brands.
                        </p>
                    </div>
                </div>
            </div>
        </section>

      </main>

      <footer className="border-t py-12 md:py-16 bg-muted/40">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="space-y-4 text-left">
              <h4 className="font-headline font-bold text-primary">Data Engine</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary transition-colors">Labelled Datasets</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">API Docs</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Synthetic Models</Link></li>
              </ul>
            </div>
            <div className="space-y-4 text-left">
              <h4 className="font-headline font-bold text-primary">B2B Solutions</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary transition-colors">Health-Tech Integration</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">CPG Intelligence</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Clinical Research</Link></li>
              </ul>
            </div>
            <div className="space-y-4 text-left">
              <h4 className="font-headline font-bold text-primary">Corporate</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary transition-colors">About Us</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Eve Count Singapore</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Ethics Board</Link></li>
              </ul>
            </div>
            <div className="space-y-4 text-left">
              <h4 className="font-headline font-bold text-primary">Governance</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary transition-colors">Privacy Charter</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Data Transparency</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Terms</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-muted-foreground">
            <div className="flex flex-col gap-1 text-center md:text-left">
                <p>&copy; {year} TopDownAI. All rights reserved.</p>
                <p className="font-semibold text-primary/80 uppercase tracking-widest">A Property of Eve Count Singapore</p>
                <p className="mt-2 text-[10px] opacity-60 max-w-sm">
                    Operating out of Singapore, TopDownAI is committed to ethical data engineering and the advancement of nutritional science through visual AI.
                </p>
            </div>
            <div className="flex flex-col items-center md:items-end gap-2">
                <div className="flex gap-4 items-center">
                    <Globe className="w-4 h-4" />
                    <span className="font-medium tracking-widest uppercase">HQ: SINGAPORE | Global API</span>
                </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
