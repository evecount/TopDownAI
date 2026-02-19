'use client';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { clients, users } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/use-auth';
import { Users, Globe2, Target, TrendingUp, Radar, Activity, Zap, ShieldAlert, Sparkles } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function AdminPage() {
    const { user } = useAuth();

    if (user.role !== 'admin') {
        return (
            <div className="flex flex-col items-center justify-center min-h-[70vh] text-center space-y-8 max-w-lg mx-auto p-6">
                <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                        <Radar className="w-12 h-12 text-primary animate-pulse" />
                    </div>
                    <div className="absolute -bottom-2 -right-2 bg-background border rounded-full p-2 shadow-sm">
                        <Sparkles className="w-4 h-4 text-primary" />
                    </div>
                </div>
                
                <div className="space-y-4 text-left">
                    <h1 className="text-4xl font-bold font-headline tracking-tight text-center">Operational Expansion Required</h1>
                    <p className="text-muted-foreground text-base leading-relaxed text-center">
                        You are currently operating with <span className="font-bold text-foreground">Standard Client Clearance</span>. To unlock global competitive telemetry and oversee the enterprise data flow, you must elevate your clearance levels.
                    </p>
                    <div className="pt-6 border-t border-dashed">
                        <p className="text-sm text-muted-foreground italic leading-relaxed text-center">
                            Mastering these administrative control planes adds a high-stakes "Strategic Intelligence" layer to your professional arsenal, preparing you for lead analyst roles in the data-moat era.
                        </p>
                    </div>
                </div>

                <div className="w-full p-6 rounded-2xl bg-primary/5 border border-primary/20 text-left space-y-4 shadow-inner">
                    <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-primary animate-pulse" />
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Self-Initiated Promotion Protocol:</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                        To activate global reconnaissance and manage client pipeline data, open your <span className="font-bold text-foreground">Profile Menu</span> (top-right avatar) and use the <span className="font-bold text-foreground">"Switch Role"</span> toggle to elevate to <span className="font-bold text-foreground">Admin</span> status.
                    </p>
                </div>

                <div className="flex flex-col w-full gap-3 pt-4">
                    <Button variant="outline" asChild className="w-full h-12 font-bold uppercase tracking-widest text-xs">
                        <Link href="/dashboard">Return to Enterprise Hub</Link>
                    </Button>
                </div>
            </div>
        )
    }

  const competitors = [
    { name: 'Spoon Guru', focus: 'Retailer Dietary Compliance', threat: 'High', region: 'Europe/US', moat: 'Static Database' },
    { name: 'Label Insight', focus: 'CPG Product Transparency', threat: 'Moderate', region: 'Global', moat: 'OCR Scanning' },
    { name: 'Passio.ai', focus: 'Mobile AI SDKs', threat: 'Medium', region: 'US', moat: 'On-Device CV' },
    { name: 'Pinto (SPINS)', focus: 'Grocery Structured Data', threat: 'Moderate', region: 'US', moat: 'Retail Partnerships' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
            <div className="flex items-center gap-2 mb-2">
                <Radar className="w-4 h-4 text-primary animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Strategic Reconnaissance Active</span>
            </div>
            <h1 className="text-4xl font-bold font-headline text-foreground">Intelligence Command</h1>
            <p className="text-muted-foreground mt-1">
                Overseeing the competitive landscape and client data uplinks for Eve Count Singapore.
            </p>
        </div>
        <div className="flex flex-col items-end">
            <span className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Global Data Share</span>
            <span className="text-2xl font-mono font-bold text-primary">12.4% <TrendingUp className="inline w-4 h-4 ml-1" /></span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
          <Card className="bg-primary/5 border-primary/20">
              <CardHeader className="p-4">
                  <CardTitle className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                    <Activity className="w-3 h-3" /> System Throughput
                  </CardTitle>
                  <div className="text-2xl font-mono font-bold mt-2">14.2k <span className="text-xs text-muted-foreground">nodes/min</span></div>
              </CardHeader>
          </Card>
          <Card>
              <CardHeader className="p-4">
                  <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Active Uplinks</CardTitle>
                  <div className="text-2xl font-mono font-bold mt-2">42 <span className="text-xs text-muted-foreground">active nodes</span></div>
              </CardHeader>
          </Card>
          <Card>
              <CardHeader className="p-4">
                  <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Intel Saturation</CardTitle>
                  <div className="text-2xl font-mono font-bold mt-2">99.8% <span className="text-xs text-muted-foreground">verified</span></div>
              </CardHeader>
          </Card>
      </div>

      <Tabs defaultValue="intelligence" className="w-full">
        <TabsList className="bg-muted/50 p-1">
          <TabsTrigger value="intelligence" className="gap-2">
            <Target className="w-4 h-4" />
            Strategic Intel
          </TabsTrigger>
          <TabsTrigger value="clients" className="gap-2">
            <Users className="w-4 h-4" />
            Client Pipeline
          </TabsTrigger>
        </TabsList>

        <TabsContent value="intelligence" className="mt-6 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-headline text-foreground">
                        <Globe2 className="w-5 h-5 text-primary" />
                        Competitive Landscape
                    </CardTitle>
                    <CardDescription>Visualizing global movers in the nutritional data-labeling and CPG intelligence space.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-muted/30">
                                <TableHead className="uppercase text-xs font-bold">Competitor</TableHead>
                                <TableHead className="uppercase text-xs font-bold">Primary Focus</TableHead>
                                <TableHead className="uppercase text-xs font-bold">Legacy Moat</TableHead>
                                <TableHead className="uppercase text-xs font-bold">Region</TableHead>
                                <TableHead className="text-right uppercase text-xs font-bold">Threat Level</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {competitors.map((comp) => (
                                <TableRow key={comp.name} className="group cursor-default hover:bg-muted/20">
                                    <TableCell className="font-bold font-headline text-foreground">{comp.name}</TableCell>
                                    <TableCell className="text-sm">{comp.focus}</TableCell>
                                    <TableCell className="text-xs font-mono text-muted-foreground">{comp.moat}</TableCell>
                                    <TableCell className="text-sm">{comp.region}</TableCell>
                                    <TableCell className="text-right">
                                        <Badge variant={comp.threat === 'High' ? 'destructive' : 'outline'} className="uppercase text-xs tracking-tighter">
                                            {comp.threat} Priority
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <div className="grid gap-6 md:grid-cols-2">
                <Card className="bg-sidebar border-sidebar-border overflow-hidden">
                    <CardHeader>
                        <CardTitle className="text-sidebar-foreground font-headline text-lg">TopDown Strategic Moat</CardTitle>
                        <CardDescription className="text-sidebar-foreground/60">Why our data ingestion outperforms static competitors.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-3">
                            <MoatPoint icon={Zap} title="Real-Time Intent" description="Static databases miss active consumer dietary shifts. We capture visual intent at point-of-consumption." />
                            <MoatPoint icon={Target} title="Synthetic Refinement" description="Our AI generates 'Future Variants' for CPG R&D, shortening the prototyping cycle by 40%." />
                            <MoatPoint icon={ShieldAlert} title="Sovereign Data" description="Compliance with Singaporean rigor provides an ethical moat for high-stakes healthcare clients." />
                        </div>
                    </CardContent>
                </Card>
                <Card className="border-dashed flex flex-col items-center justify-center p-8 text-center bg-muted/20">
                    <Globe2 className="w-12 h-12 text-muted-foreground mb-4 opacity-20" />
                    <h4 className="font-bold text-muted-foreground uppercase tracking-widest text-xs">Awaiting Regional Update</h4>
                    <p className="text-xs text-muted-foreground italic mt-2">EU/US Market Telemetry expected in T-minus 14h.</p>
                </Card>
            </div>
        </TabsContent>

        <TabsContent value="clients" className="mt-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-foreground">Active Deployment Pipeline</CardTitle>
                    <CardDescription>Managing the data flow and plan compliance for all enterprise clients.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                    <TableHeader>
                        <TableRow className="bg-muted/30">
                            <TableHead className="uppercase text-xs font-bold">Deployment Target</TableHead>
                            <TableHead className="uppercase text-xs font-bold">Admin Lead</TableHead>
                            <TableHead className="uppercase text-xs font-bold">Service Tier</TableHead>
                            <TableHead className="text-right uppercase text-xs font-bold">Node Capture</TableHead>
                            <TableHead className="text-right uppercase text-xs font-bold">Labeling Saturation</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {clients.map((client) => {
                            const clientAdmin = users.find(u => u.id === client.adminUserId);
                            return (
                                <TableRow key={client.id} className="hover:bg-muted/20">
                                    <TableCell className="font-bold font-headline text-primary">{client.companyName}</TableCell>
                                    <TableCell className="text-sm">{clientAdmin ? clientAdmin.name : 'Unassigned'}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className="capitalize text-xs">{client.plan}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right font-mono font-bold">{client.usage.images.toLocaleString()}</TableCell>
                                    <TableCell className="text-right font-mono text-muted-foreground">{client.usage.descriptions.toLocaleString()}</TableCell>
                                </TableRow>
                            )
                        })}
                    </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function MoatPoint({ icon: Icon, title, description }: { icon: any; title: string; description: string }) {
    return (
        <div className="flex gap-4 items-start p-3 rounded-lg bg-sidebar-accent/50 border border-sidebar-border">
            <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4 text-primary" />
            </div>
            <div>
                <h5 className="text-xs font-bold uppercase tracking-widest text-sidebar-foreground">{title}</h5>
                <p className="text-xs text-sidebar-foreground/70 leading-relaxed mt-0.5">{description}</p>
            </div>
        </div>
    )
}
