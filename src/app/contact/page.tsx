
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Microscope, Database, Zap, Globe, Cpu, Users, ArrowLeft, Mail, MapPin } from 'lucide-react';
import Link from 'next/link';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    scope: '',
  });

  const handleTransmit = () => {
    const subject = encodeURIComponent(`Deployment Request: ${formData.name}`);
    const body = encodeURIComponent(
      `Full Name: ${formData.name}\n` +
      `Corporate Email: ${formData.email}\n\n` +
      `Project Scope & Requirements:\n${formData.scope}`
    );
    
    window.location.href = `mailto:gwen@evecount.com?subject=${subject}&body=${body}`;
  };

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
          <Button variant="ghost" asChild>
            <Link href="/" className="gap-2">
              <ArrowLeft className="w-4 h-4" /> Back to Home
            </Link>
          </Button>
        </div>
      </header>

      <main className="container mx-auto py-12 px-4 md:px-6 max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* Services Content */}
          <div className="space-y-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-[0.4em] text-primary">Strategic Reconnaissance Unit</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight mb-6 text-left">Strategic Support & Data Analytics</h1>
              <p className="text-xl text-muted-foreground leading-relaxed font-medium text-left">
                We are a team of Singapore-based analysts and engineers punching above our weight. We provide SME-focused agility with the rigor required for global enterprise deployments.
              </p>
            </div>

            <div className="grid gap-8">
              <ServiceItem 
                icon={Database}
                title="Bespoke Dataset Engineering"
                description="We don't just find data; we engineer it. Custom high-fidelity training sets tailored for specific CPG verticals, shortening your R&D cycle by months."
              />
              <ServiceItem 
                icon={Zap}
                title="Agile Visual Pipelines"
                description="Deploy visual AI markers for smaller-scale SME projects. We bridge the gap between niche consumer signals and large-scale data moats."
              />
              <ServiceItem 
                icon={Microscope}
                title="Nutritional Science Audits"
                description="Visual verification of keto, celiac, and diabetic-friendly markers using our proprietary computer vision weights."
              />
            </div>

            <div className="p-8 rounded-2xl bg-primary/5 border border-primary/20 space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                    <Users className="w-4 h-4" /> Global Collaboration
                </h4>
                <p className="text-lg text-muted-foreground leading-relaxed text-left">
                    Based in Singapore, our analysts work directly with your internal teams to capture consumption intent across demographics, delivering structured research outputs that inform high-stakes procurement.
                </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="space-y-8">
            <Card className="border-2 shadow-2xl">
              <CardHeader className="p-8 pb-0 text-left">
                <CardTitle className="text-2xl font-headline">Initialize Deployment Request</CardTitle>
                <CardDescription className="text-lg">Speak directly with a Lead Analyst about your research requirements.</CardDescription>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="grid gap-4">
                  <div className="space-y-2 text-left">
                    <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Full Name</label>
                    <Input 
                      placeholder="Enter your name" 
                      className="h-12 text-lg" 
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2 text-left">
                    <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Corporate Email</label>
                    <Input 
                      type="email" 
                      placeholder="email@company.com" 
                      className="h-12 text-lg" 
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2 text-left">
                    <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Project Scope</label>
                    <Textarea 
                      placeholder="Describe your data vertical requirements..." 
                      className="min-h-[150px] text-lg p-4" 
                      value={formData.scope}
                      onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                    />
                  </div>
                </div>
                <Button 
                  size="lg" 
                  className="w-full h-14 text-xl font-bold shadow-xl shadow-primary/20"
                  onClick={handleTransmit}
                  disabled={!formData.name || !formData.email || !formData.scope}
                >
                  Transmit Request <Zap className="ml-2 w-5 h-5 fill-primary-foreground" />
                </Button>
              </CardContent>
            </Card>

            <div className="grid sm:grid-cols-2 gap-4">
                <ContactInfoItem icon={Mail} label="Email Uplink" value="analysts@topdownfood.com" />
                <ContactInfoItem icon={MapPin} label="HQ Location" value="Singapore Science Park II" />
            </div>
          </div>
        </div>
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

function ServiceItem({ icon: Icon, title, description }: { icon: any; title: string; description: string }) {
  return (
    <div className="flex gap-6 items-start text-left">
      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
        <Icon className="w-8 h-8 text-primary" />
      </div>
      <div>
        <h3 className="text-2xl font-bold font-headline mb-2">{title}</h3>
        <p className="text-lg text-muted-foreground leading-relaxed font-medium">{description}</p>
      </div>
    </div>
  );
}

function ContactInfoItem({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
    return (
        <div className="p-6 rounded-xl border bg-muted/10 flex flex-col items-center text-center gap-2">
            <Icon className="w-5 h-5 text-primary" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">{label}</span>
            <span className="text-sm font-bold font-mono">{value}</span>
        </div>
    )
}
