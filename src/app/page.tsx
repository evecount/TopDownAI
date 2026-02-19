'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Camera, ScanLine, Globe, Database, BarChart3, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const [year, setYear] = useState<number>(2025);
  const galleryImages = PlaceHolderImages.filter(p => p.id.startsWith('asset-image-') || p.id === 'visual-studio-output');

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <Camera className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-headline text-lg font-bold">TopDownAI</span>
          </Link>
          <div className="flex items-center gap-4">
             <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                <Link href="#" className="hover:text-primary transition-colors">Datasets</Link>
                <Link href="#" className="hover:text-primary transition-colors">Data Engine</Link>
                <Link href="#" className="hover:text-primary transition-colors">API</Link>
            </nav>
            <Button asChild>
                <Link href="/dashboard">
                Get Started <ArrowRight className="ml-2 h-4 w-4" />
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
                    A property of Eve Count Singapore
                  </div>
                  <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline">
                    Transforming Food Scans into Global Intelligence
                  </h1>
                  <p className="max-w-[700px] text-muted-foreground md:text-xl">
                    Our AI-powered engine turns top-down food photography into rich, labeled nutrition data. We bridge the gap between consumer cooking and enterprise-grade health insights.
                  </p>
                   <div className="mt-8 flex flex-col sm:flex-row gap-4">
                      <Button size="lg" asChild>
                        <Link href="/visual-studio">
                          Try the AI Studio
                        </Link>
                      </Button>
                      <Button size="lg" variant="outline">
                        Explore Data Solutions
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
                                    <p className="mt-4 font-bold text-xl uppercase tracking-widest">Scan Dish</p>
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
                        <h3 className="text-xl font-bold font-headline">Properly Labelled Data</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Every user scan is transformed into a multi-layered data object, detailing ingredients, dietary compliance, and visual descriptors for model training.
                        </p>
                    </div>
                    <div className="flex flex-col items-center text-center space-y-4">
                        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                            <BarChart3 className="w-8 h-8 text-primary" />
                        </div>
                        <h3 className="text-xl font-bold font-headline">Market Intelligence</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Anonymized, aggregated insights for CPG and health-tech brands to understand real-world dietary shifts and ingredient popularity in real-time.
                        </p>
                    </div>
                    <div className="flex flex-col items-center text-center space-y-4">
                        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                            <ShieldCheck className="w-8 h-8 text-primary" />
                        </div>
                        <h3 className="text-xl font-bold font-headline">Privacy-First Research</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Our ethical data pipeline ensures high-utility research outputs while strictly adhering to global data protection standards.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <section className="w-full pb-12 md:pb-24 lg:pb-32 mt-12">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center mb-12 text-center">
                    <h2 className="text-3xl font-bold tracking-tighter font-headline mb-4">Inspiration & Training Feed</h2>
                    <p className="text-muted-foreground max-w-2xl">
                        Preview the visual data generated by our community. Each image represents a successful label and recipe correction in our growing library.
                    </p>
                </div>
                 <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {galleryImages.map((image, index) => (
                        <div key={image.id} className="relative aspect-square overflow-hidden rounded-lg group border shadow-sm">
                            <Image 
                                src={image.imageUrl}
                                alt={image.description}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                data-ai-hint={image.imageHint}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                                <span className="text-white text-[10px] font-mono tracking-tighter mb-1">DATA_UUID: {image.id.toUpperCase()}</span>
                                <span className="text-primary text-[10px] font-bold uppercase">LABELLED: {image.imageHint}</span>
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
              <h4 className="font-headline font-bold text-primary">Data Solutions</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary transition-colors">Labelled Datasets</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">API Documentation</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Research Licensing</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Custom Metadata</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-headline font-bold text-primary">Intelligence</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary transition-colors">Market Trends</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Dietary Analytics</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Consumer Reports</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">White Papers</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-headline font-bold text-primary">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary transition-colors">About Us</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Eve Count Singapore</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Media Relations</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Ethics Board</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-headline font-bold text-primary">Governance</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary transition-colors">Data Privacy</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">GDPR Compliance</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Data Transparency</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-muted-foreground">
            <div className="flex flex-col gap-1 text-center md:text-left">
                <p>&copy; {year} TopDownAI. All rights reserved.</p>
                <p className="font-semibold text-primary/80">TopDownAI is a property of Eve Count Singapore</p>
                <p className="mt-2 text-[10px] opacity-60 max-w-sm">
                    Headquartered in Singapore, we are committed to ethical data collection and the advancement of nutritional science through visual artificial intelligence.
                </p>
            </div>
            <div className="flex flex-col items-center md:items-end gap-2">
                <div className="flex gap-4 items-center">
                    <Globe className="w-4 h-4" />
                    <span className="font-medium tracking-widest uppercase">Global Operations | Singapore</span>
                </div>
                <div className="flex gap-6 mt-4">
                    <Link href="#" className="hover:text-primary transition-colors underline decoration-primary/30 underline-offset-4">Legal Notice</Link>
                    <Link href="#" className="hover:text-primary transition-colors underline decoration-primary/30 underline-offset-4">Cookie Policy</Link>
                </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
