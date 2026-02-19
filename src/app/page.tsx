'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Camera, ScanLine, Globe, Database, BarChart3, ShieldCheck, Cpu } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const [year, setYear] = useState<number>(2025);
  const galleryImages = PlaceHolderImages.filter(p => p.id.startsWith('asset-image-') || p.id === 'visual-studio-output');

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <Cpu className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-headline text-lg font-bold">TopDownAI</span>
          </Link>
          <div className="flex items-center gap-4">
             <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                <Link href="#" className="hover:text-primary transition-colors">Data Engine</Link>
                <Link href="#" className="hover:text-primary transition-colors">API</Link>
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
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
                <div className="space-y-4">
                  <div className="inline-flex items-center rounded-full border border-primary/20 px-3 py-1 text-xs font-semibold bg-primary/5 text-primary mb-2">
                    An Eve Count Singapore Property
                  </div>
                  <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline">
                    Turnkey Nutritional Intelligence for B2B
                  </h1>
                  <p className="max-w-[700px] text-muted-foreground md:text-xl">
                    Our AI labeling pipeline transforms consumer food scans into high-fidelity, research-ready datasets. Power your CPG, health-tech, or clinical platform with TopDownAI.
                  </p>
                   <div className="mt-8 flex flex-col sm:flex-row gap-4">
                      <Button size="lg" asChild>
                        <Link href="/visual-studio">
                          Try Live Demo
                        </Link>
                      </Button>
                      <Button size="lg" variant="outline">
                        Request API Access
                      </Button>
                    </div>
                </div>
                 <div className="flex justify-center">
                    <div className="relative w-80 h-80 group">
                        <Link href="/visual-studio">
                            <div className="absolute inset-0 rounded-full border-4 border-dashed border-muted group-hover:border-primary transition-all duration-300 group-hover:scale-105 group-hover:rotate-6"></div>
                            <div className="absolute inset-4 rounded-full bg-muted/50 flex items-center justify-center scanner-animation-container overflow-hidden">
                                 <div className="absolute inset-0 scanner-animation"></div>
                                 <div className="text-center text-primary z-10">
                                    <ScanLine className="mx-auto h-24 w-24 opacity-80" />
                                    <p className="mt-4 font-bold text-xl uppercase tracking-widest">Deploy Scan</p>
                                 </div>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 bg-muted/30">
            <div className="container px-4 md:px-6">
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

        <section className="w-full pb-12 md:pb-24 lg:pb-32 mt-12">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center mb-12 text-center">
                    <h2 className="text-3xl font-bold tracking-tighter font-headline mb-4">Sample High-Fidelity Outputs</h2>
                    <p className="text-muted-foreground max-w-2xl">
                        Explore our growing library of synthetic and corrected nutritional labels, used by R&D teams to train next-gen health models.
                    </p>
                </div>
                 <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {galleryImages.map((image) => (
                        <div key={image.id} className="relative aspect-square overflow-hidden rounded-lg group border shadow-sm">
                            <Image 
                                src={image.imageUrl}
                                alt={image.description}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                data-ai-hint={image.imageHint}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                                <span className="text-white text-[10px] font-mono tracking-tighter mb-1">NODE_ID: {image.id.toUpperCase()}</span>
                                <span className="text-primary text-[10px] font-bold uppercase">TRAINED: {image.imageHint}</span>
                            </div>
                        </div>
                    ))}
                 </div>
            </div>
        </section>

      </main>

      <footer className="border-t py-12 md:py-16 bg-muted/40">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="space-y-4">
              <h4 className="font-headline font-bold text-primary">Data Engine</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary transition-colors">Labelled Datasets</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">API Docs</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Synthetic Models</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-headline font-bold text-primary">B2B Solutions</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary transition-colors">Health-Tech Integration</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">CPG Intelligence</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Clinical Research</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-headline font-bold text-primary">Corporate</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary transition-colors">About Us</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Eve Count Singapore</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Ethics Board</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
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
