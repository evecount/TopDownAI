'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { 
  Microscope, 
  Database, 
  Zap, 
  Globe, 
  Cpu, 
  Users, 
  ArrowLeft, 
  CheckCircle2, 
  Clock, 
  BarChart3, 
  ShieldCheck,
  FileJson,
  Box,
  Sparkles,
  TrendingUp,
  Shield
} from 'lucide-react';
import Link from 'next/link';

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto h-20 flex items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <Cpu className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-headline text-xl font-bold">TopDownAI</span>
          </Link>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
                <Link href="/" className="gap-2">
                <ArrowLeft className="w-4 h-4" /> Home
                </Link>
            </Button>
            <Button asChild>
                <Link href="/contact">Contact Analysts</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto py-16 px-4 md:px-6 max-w-7xl space-y-24">
        {/* Intro Section */}
        <section className="text-center space-y-6 max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-bold uppercase tracking-[0.4em] text-primary">Service Architecture V2.5</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold font-headline tracking-tight">Strategic Service Framework</h1>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-medium">
            Tailored data engineering for the world's most ambitious CPG brands and SME innovators. Based in Singapore, delivering global market signals.
          </p>
        </section>

        {/* The Three Pillars */}
        <div className="grid gap-12 lg:grid-cols-3">
          <div id="datasets" className="space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
              <Database className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-3xl font-bold font-headline">Labelled Datasets</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Proprietary visual nodes mapped with 99.8% precision. We generate high-fidelity training sets that identify dietary intent at the pixel level, allowing you to build proprietary data moats.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-base font-bold text-foreground/80">
                <CheckCircle2 className="w-5 h-5 text-primary" /> Vertical Spectral Mapping
              </li>
              <li className="flex items-center gap-2 text-base font-bold text-foreground/80">
                <CheckCircle2 className="w-5 h-5 text-primary" /> Ingredient Vectorization
              </li>
              <li className="flex items-center gap-2 text-base font-bold text-foreground/80">
                <CheckCircle2 className="w-5 h-5 text-primary" /> SOC2 Compliant Storage
              </li>
            </ul>
          </div>

          <div id="support" className="space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
              <Users className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-3xl font-bold font-headline">Strategic Support</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Direct access to our Singapore-based lead analysts. We punch above our weight, providing the personalized rigor of a boutique agency with the technical scale of a global engine.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-base font-bold text-foreground/80">
                <CheckCircle2 className="w-5 h-5 text-primary" /> SME Agility Coaching
              </li>
              <li className="flex items-center gap-2 text-base font-bold text-foreground/80">
                <CheckCircle2 className="w-5 h-5 text-primary" /> Market Sentiment Audits
              </li>
              <li className="flex items-center gap-2 text-base font-bold text-foreground/80">
                <CheckCircle2 className="w-5 h-5 text-primary" /> Custom API Engineering
              </li>
            </ul>
          </div>

          <div id="models" className="space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
              <Zap className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-3xl font-bold font-headline">Synthetic Models</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Future-proof your R&D cycles. We create synthetic meal variants to simulate future market shifts, allowing your procurement teams to anticipate trends before they hit the retail shelf.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-base font-bold text-foreground/80">
                <CheckCircle2 className="w-5 h-5 text-primary" /> R&D Prototyping (Visual)
              </li>
              <li className="flex items-center gap-2 text-base font-bold text-foreground/80">
                <CheckCircle2 className="w-5 h-5 text-primary" /> Intent Projection AI
              </li>
              <li className="flex items-center gap-2 text-base font-bold text-foreground/80">
                <CheckCircle2 className="w-5 h-5 text-primary" /> Cross-Vertical Synthesis
              </li>
            </ul>
          </div>
        </div>

        {/* THE RESULTANT PRODUCT SECTION */}
        <section className="relative overflow-hidden rounded-[2.5rem] bg-sidebar p-1 px-1">
          <div className="absolute top-0 right-0 p-12 opacity-5">
              <Shield className="w-64 h-64 text-primary" />
          </div>
          <Card className="bg-sidebar border-sidebar-border text-sidebar-foreground p-8 md:p-16 space-y-12">
            <div className="max-w-4xl space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                   <ShieldCheck className="w-7 h-7 text-primary" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold font-headline tracking-tight">The Resultant Product: A Proprietary Visual Intelligence Moat</h2>
              </div>
              <p className="text-xl text-sidebar-foreground/70 leading-relaxed font-medium">
                For high-stakes CPG brands and innovative SMEs, we don't just deliver data—we deliver a sovereign intelligence moat. You are acquiring high-fidelity assets engineered to inform multi-million dollar procurement and R&D cycles.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              <ResultProductItem 
                icon={FileJson}
                title="Labeled Training Sets"
                desc="Thousands of visual 'Research Nodes' (JSON/CSV) capturing real-world consumption intent and dietary markers."
              />
              <ResultProductItem 
                icon={Box}
                title="Optimized AI Weights"
                desc="Inference-ready model files (.onnx, .pt) custom-trained for direct integration into your proprietary R&D pipelines."
              />
              <ResultProductItem 
                icon={Sparkles}
                title="Synthetic Prototypes"
                desc="AI-generated visual variants used to anticipate market shifts and skip months of expensive physical prototyping."
              />
              <ResultProductItem 
                icon={TrendingUp}
                title="Market Telemetry"
                desc="A live, structured signal feed identifying micro-trends (e.g., '12% rise in Keto-intent') before they hit retail."
              />
            </div>
          </Card>
        </section>

        {/* Packages Section */}
        <section className="space-y-12 bg-muted/20 p-8 md:p-16 rounded-[2rem] border-2">
            <div className="text-center space-y-4">
                <h2 className="text-4xl font-bold font-headline uppercase tracking-tighter">Strategic Engagement Packages</h2>
                <p className="text-xl text-muted-foreground italic">Project-based timelines engineered for measurable ROI.</p>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Package 1 */}
                <Card className="flex flex-col border-2 hover:border-primary transition-all shadow-xl">
                    <CardHeader className="p-8 text-left">
                        <div className="flex justify-between items-start mb-4">
                            <Badge variant="outline" className="text-xs font-bold tracking-widest uppercase">SME / Startup focus</Badge>
                            <Clock className="w-5 h-5 text-muted-foreground" />
                        </div>
                        <CardTitle className="text-3xl font-headline font-bold">Agile Node Pilot</CardTitle>
                        <CardDescription className="text-lg mt-2">4 - 6 Weeks Deployment</CardDescription>
                    </CardHeader>
                    <CardContent className="p-8 pt-0 flex-1 space-y-6">
                        <div className="text-4xl font-bold font-mono">$4.5k<span className="text-sm font-normal text-muted-foreground"> / pilot</span></div>
                        <p className="text-base text-muted-foreground leading-relaxed">Perfect for founders testing a single CPG vertical. Capture high-fidelity intent signals from a focused consumer segment.</p>
                        <ul className="space-y-3 text-sm font-bold">
                            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> 5k Proprietary Data Nodes</li>
                            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> Single Vertical Analysis</li>
                            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> Final Research PDF Report</li>
                        </ul>
                    </CardContent>
                    <CardFooter className="p-8">
                        <Button variant="outline" className="w-full h-12 text-lg font-bold" asChild>
                            <Link href="/contact">Inquire for Pilot</Link>
                        </Button>
                    </CardFooter>
                </Card>

                {/* Package 2 */}
                <Card className="flex flex-col border-4 border-primary relative shadow-2xl scale-105 z-10 bg-background">
                    <div className="absolute top-0 right-8 -translate-y-1/2 bg-primary text-primary-foreground text-xs font-bold uppercase px-4 py-1.5 rounded-full tracking-widest shadow-lg">
                        Most Popular
                    </div>
                    <CardHeader className="p-8 text-left">
                        <div className="flex justify-between items-start mb-4">
                            <Badge variant="default" className="text-xs font-bold tracking-widest uppercase">Growth / Mid-Market</Badge>
                            <BarChart3 className="w-5 h-5 text-primary" />
                        </div>
                        <CardTitle className="text-3xl font-headline font-bold">Vertical Scaling Engine</CardTitle>
                        <CardDescription className="text-lg mt-2">3 - 6 Months Engagement</CardDescription>
                    </CardHeader>
                    <CardContent className="p-8 pt-0 flex-1 space-y-6">
                        <div className="text-4xl font-bold font-mono">$12k<span className="text-sm font-normal text-muted-foreground"> / quarter</span></div>
                        <p className="text-base text-muted-foreground leading-relaxed">Our flagship analyst-led engine. Aggregate complex dietary shifts and map consumer intent across multiple retail nodes.</p>
                        <ul className="space-y-3 text-sm font-bold">
                            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> 50k Proprietary Data Nodes</li>
                            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> Multi-Vertical Signal Mapping</li>
                            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> Live R&D Telemetry Dashboard</li>
                        </ul>
                    </CardContent>
                    <CardFooter className="p-8">
                        <Button className="w-full h-12 text-lg font-bold shadow-xl shadow-primary/20" asChild>
                            <Link href="/contact">Activate Growth Engine</Link>
                        </Button>
                    </CardFooter>
                </Card>

                {/* Package 3 */}
                <Card className="flex flex-col border-2 hover:border-primary transition-all shadow-xl">
                    <CardHeader className="p-8 text-left">
                        <div className="flex justify-between items-start mb-4">
                            <Badge variant="outline" className="text-xs font-bold tracking-widest uppercase">Institutional / CPG</Badge>
                            <ShieldCheck className="w-5 h-5 text-muted-foreground" />
                        </div>
                        <CardTitle className="text-3xl font-headline font-bold">Institutional Moat Architect</CardTitle>
                        <CardDescription className="text-lg mt-2">12+ Months Partnership</CardDescription>
                    </CardHeader>
                    <CardContent className="p-8 pt-0 flex-1 space-y-6">
                        <div className="text-4xl font-bold font-mono">Custom<span className="text-sm font-normal text-muted-foreground"> / annual</span></div>
                        <p className="text-base text-muted-foreground leading-relaxed">For the world's leading food movers. Build a sovereign visual AI moat that informs global procurement and ESG cycles.</p>
                        <ul className="space-y-3 text-sm font-bold">
                            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> 500k+ Proprietary Nodes / Year</li>
                            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> Custom Synthetic Model Training</li>
                            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> Sovereign Data Governance</li>
                        </ul>
                    </CardContent>
                    <CardFooter className="p-8">
                        <Button variant="outline" className="w-full h-12 text-lg font-bold" asChild>
                            <Link href="/contact">Request Strategic Brief</Link>
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </section>

        {/* Closing CTA */}
        <section className="text-center space-y-8 py-12">
            <h3 className="text-3xl font-bold font-headline">Ready to start creating your digital assets?</h3>
            <div className="flex flex-wrap justify-center gap-4">
                <Button size="lg" className="h-14 px-10 text-xl font-bold" asChild>
                    <Link href="/contact">Contact Lead Analyst</Link>
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-10 text-xl font-bold" asChild>
                    <Link href="/visual-studio">Try Visual Demo</Link>
                </Button>
            </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-12 bg-muted/20">
        <div className="container mx-auto px-4 md:px-6 text-center text-muted-foreground">
          <p className="text-sm font-bold uppercase tracking-widest">A Property of Eve Count Singapore</p>
          <p className="mt-2 text-xs">© 2025 TopDownAI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function ResultProductItem({ icon: Icon, title, desc }: { icon: any; title: string; desc: string }) {
  return (
    <div className="space-y-3 p-6 rounded-2xl bg-sidebar-accent/50 border border-sidebar-border hover:border-primary/50 transition-colors group">
      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <h4 className="text-lg font-bold font-headline leading-tight">{title}</h4>
      <p className="text-sm text-sidebar-foreground/60 leading-relaxed font-medium">{desc}</p>
    </div>
  )
}

function Badge({ children, variant = "default", className }: { children: React.ReactNode, variant?: any, className?: string }) {
    const base = "inline-flex items-center rounded-full px-2.5 py-0.5 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2";
    const variants = {
        default: "bg-primary text-primary-foreground shadow",
        outline: "text-foreground border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
    };
    return (
        <div className={`${base} ${variants[variant as keyof typeof variants] || variants.default} ${className}`}>
            {children}
        </div>
    );
}
