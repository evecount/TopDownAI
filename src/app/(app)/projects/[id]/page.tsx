'use client';

import { notFound } from 'next/navigation';
import { projects, assets as allAssets } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, ImageIcon, Download, Share2, Database, ShieldCheck, Activity, Terminal, FileJson, FileSpreadsheet, Box } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Asset } from '@/lib/types';
import React from 'react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const { id } = React.use(params);
  const project = projects.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  const projectAssets = allAssets.filter((a) => a.projectId === project.id);
  const imageAssets = projectAssets.filter((a) => a.type === 'image');
  const blogAssets = projectAssets.filter((a) => a.type === 'blog');
  const menuAssets = projectAssets.filter((a) => a.type === 'menu_description');

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div>
            <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Database className="w-6 h-6 text-primary" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold font-headline leading-none text-foreground">{project.name}</h1>
                    <p className="text-xs text-muted-foreground font-mono mt-1 uppercase tracking-widest">Dataset UID: {project.id}</p>
                </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
                <Badge variant={project.status === 'active' ? 'default' : 'secondary'} className="uppercase text-[12px] tracking-widest">
                    {project.status}
                </Badge>
                <Badge variant="outline" className="uppercase text-[12px] tracking-widest">
                    CPG-NUTRITIONAL-V1
                </Badge>
            </div>
        </div>
        <div className="flex gap-2">
            <Button variant="outline" size="sm" className="h-10 px-4 text-sm font-bold">
                <Share2 className="w-4 h-4 mr-2" />
                Collaborate
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button size="sm" className="h-10 px-6 text-sm shadow-lg shadow-primary/20 font-bold">
                    <Download className="w-4 h-4 mr-2" />
                    Download Model Weights
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64 p-2">
                 <DropdownMenuLabel className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-bold mb-1">Inference Formats</DropdownMenuLabel>
                 <DropdownMenuItem className="gap-2 py-3 cursor-pointer">
                    <Database className="w-4 h-4 text-primary" /> PyTorch Weights (.pt)
                 </DropdownMenuItem>
                 <DropdownMenuItem className="gap-2 py-3 cursor-pointer">
                    <Box className="w-4 h-4 text-blue-500" /> ONNX Format (.onnx)
                 </DropdownMenuItem>
                 <DropdownMenuItem className="gap-2 py-3 cursor-pointer">
                    <Terminal className="w-4 h-4 text-green-500" /> TensorRT Plan (.plan)
                 </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <MetricSummary title="Signal Accuracy" value="99.8%" />
        <MetricSummary title="Total Nodes" value="142K" />
        <MetricSummary title="Sync Status" value="STABLE" success />
        <MetricSummary title="Compliance" value="SOC2/HIPAA" />
      </div>

      <Tabs defaultValue="images" className="w-full">
        <div className="flex items-center justify-between border-b pb-1">
            <TabsList className="bg-transparent h-auto p-0 gap-8">
                <TabsTrigger value="images" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-3 px-0 text-sm font-bold uppercase tracking-widest">
                    <ImageIcon className="mr-2 h-4 w-4" />Visual Nodes
                </TabsTrigger>
                <TabsTrigger value="blogs" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-3 px-0 text-sm font-bold uppercase tracking-widest">
                    <FileText className="mr-2 h-4 w-4" />Synthetic Labels
                </TabsTrigger>
                <TabsTrigger value="data-scientist" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-3 px-0 text-sm font-bold uppercase tracking-widest">
                    <Activity className="mr-2 h-4 w-4" />Lab Data
                </TabsTrigger>
            </TabsList>
        </div>

        <TabsContent value="images" className="mt-8">
            <AssetGrid assets={imageAssets} />
        </TabsContent>
        <TabsContent value="blogs" className="mt-8">
            <AssetList assets={blogAssets} />
        </TabsContent>
        <TabsContent value="data-scientist" className="mt-8">
            <DataScientistView />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function MetricSummary({ title, value, success }: { title: string; value: string; success?: boolean }) {
    return (
        <Card className="bg-muted/10 border-2">
            <CardHeader className="p-4 pb-2">
                <CardDescription className="text-[11px] uppercase font-bold tracking-widest text-muted-foreground">{title}</CardDescription>
                <CardTitle className={cn("text-2xl font-mono font-bold", success ? "text-green-600" : "text-foreground")}>{value}</CardTitle>
            </CardHeader>
        </Card>
    );
}

function DataScientistView() {
  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <DataProductCard 
            icon={FileJson} 
            title="Dataset JSON" 
            desc="Proprietary structured labeling objects for internal SDKs."
            code='{ "node_id": "ND-891", "label": "KETO_SDR", "confidence": 0.998 }'
            buttonText="Download JSON"
        />
        <DataProductCard 
            icon={FileSpreadsheet} 
            title="Research CSV" 
            desc="Flattened tabular consumption signals for market analysis."
            code="timestamp,node_id,label,conf,lat,lng\n2023-07-20,ND-891,KETO,0.99"
            buttonText="Download CSV"
        />
        <DataProductCard 
            icon={Terminal} 
            title="API Access Specs" 
            desc="Direct endpoint configuration for real-time node uplinks."
            code="GET /v1/datasets/proj-1/nodes\nAuthorization: Bearer [TOKEN]"
            buttonText="View API Docs"
        />
    </div>
  )
}

function DataProductCard({ icon: Icon, title, desc, code, buttonText }: { icon: any; title: string; desc: string; code: string; buttonText: string }) {
    return (
        <Card className="bg-card border-2 shadow-sm flex flex-col h-full">
            <CardHeader>
                <CardTitle className="text-base font-bold uppercase tracking-widest flex items-center gap-3">
                  <Icon className="w-5 h-5 text-primary" /> {title}
                </CardTitle>
                <CardDescription className="text-sm font-medium leading-relaxed">{desc}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
                <div className="bg-black p-4 rounded-lg font-mono text-[11px] text-green-500/80 mb-6 border shadow-inner overflow-hidden">
                    <code className="whitespace-pre-wrap">{code}</code>
                </div>
                <Button variant="outline" className="w-full h-12 font-bold uppercase tracking-widest border-2">
                    {buttonText}
                </Button>
            </CardContent>
        </Card>
    )
}

function AssetGrid({ assets }: { assets: Asset[] }) {
    if (assets.length === 0) return <EmptyState />;
    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {assets.map(asset => {
                const image = PlaceHolderImages.find(p => p.id === asset.imageId);
                return (
                    <Card key={asset.id} className="overflow-hidden group border-2 shadow-sm hover:border-primary transition-all duration-300">
                        <div className="relative h-56 w-full bg-black">
                            {image && (
                                <Image 
                                    src={image.imageUrl} 
                                    alt={asset.name} 
                                    fill 
                                    className="object-cover opacity-80 group-hover:scale-110 transition-transform duration-700" 
                                    data-ai-hint={image.imageHint}
                                />
                            )}
                            <div className="absolute top-3 left-3 px-2 py-1 bg-black/70 text-[10px] text-primary font-mono rounded backdrop-blur-md border border-primary/20 uppercase tracking-widest font-bold">
                                NODE_ID_{asset.id.toUpperCase()}
                            </div>
                        </div>
                         <CardHeader className="p-5">
                            <CardTitle className="text-base font-bold truncate">{asset.name}</CardTitle>
                            <div className="flex items-center justify-between mt-3">
                                <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Confidence Signal</p>
                                <p className="text-xs font-mono font-bold text-primary">99.84%</p>
                            </div>
                         </CardHeader>
                    </Card>
                );
            })}
        </div>
    )
}

function AssetList({ assets }: { assets: Asset[] }) {
    if (assets.length === 0) return <EmptyState />;
    return (
        <div className="grid gap-6 md:grid-cols-2">
            {assets.map(asset => (
                 <Card key={asset.id} className="bg-card border-2 border-dashed">
                    <CardHeader className="pb-3 p-6">
                        <div className="flex justify-between items-start">
                            <CardTitle className="text-lg font-bold leading-tight">{asset.name}</CardTitle>
                            <Badge variant="outline" className="text-[10px] font-mono tracking-widest uppercase py-1">LABEL_V1</Badge>
                        </div>
                        <CardDescription className="text-[10px] font-bold uppercase tracking-widest">TIMESTAMP: {new Date(asset.createdAt).toISOString()}</CardDescription>
                    </CardHeader>
                    <CardContent className="p-6 pt-0">
                        <div className="p-4 rounded-lg bg-black/5 border font-mono text-xs text-muted-foreground leading-relaxed italic">
                            {asset.content}
                        </div>
                    </CardContent>
                 </Card>
            ))}
        </div>
    )
}

function EmptyState() {
    return (
      <div className="text-center py-24 border-4 border-dashed rounded-2xl bg-muted/5">
        <Activity className="w-16 h-16 text-muted-foreground mx-auto mb-6 opacity-20" />
        <h3 className="text-2xl font-bold font-headline">Data Pipeline Empty</h3>
        <p className="text-lg text-muted-foreground max-w-sm mx-auto">Trigger a scan deployment to populate this dataset with high-fidelity nodes.</p>
      </div>
    );
}

import { cn } from '@/lib/utils';
import { DropdownMenuLabel } from '@/components/ui/dropdown-menu';
