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
                <Badge variant={project.status === 'active' ? 'default' : 'secondary'} className="uppercase text-[10px] tracking-widest">
                    {project.status}
                </Badge>
                <Badge variant="outline" className="uppercase text-[10px] tracking-widest">
                    CPG-NUTRITIONAL-V1
                </Badge>
            </div>
        </div>
        <div className="flex gap-2">
            <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Collaborate
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button size="sm" className="shadow-lg shadow-primary/20">
                    <Download className="w-4 h-4 mr-2" />
                    Download Model Weights
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                 <DropdownMenuItem className="gap-2">
                    <Database className="w-4 h-4" /> PyTorch Weights (.pt)
                 </DropdownMenuItem>
                 <DropdownMenuItem className="gap-2">
                    <Box className="w-4 h-4" /> ONNX Format (.onnx)
                 </DropdownMenuItem>
                 <DropdownMenuItem className="gap-2">
                    <Terminal className="w-4 h-4" /> TensorRT Plan (.plan)
                 </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card className="bg-primary/5 border-primary/20">
            <CardHeader className="p-4 pb-2">
                <CardDescription className="text-[10px] uppercase font-bold">Signal Accuracy</CardDescription>
                <CardTitle className="text-2xl font-mono">99.8%</CardTitle>
            </CardHeader>
        </Card>
        <Card>
            <CardHeader className="p-4 pb-2">
                <CardDescription className="text-[10px] uppercase font-bold">Total Tokens</CardDescription>
                <CardTitle className="text-2xl font-mono">142K</CardTitle>
            </CardHeader>
        </Card>
        <Card>
            <CardHeader className="p-4 pb-2">
                <CardDescription className="text-[10px] uppercase font-bold">Uptime Status</CardDescription>
                <CardTitle className="text-2xl font-mono text-green-500">STABLE</CardTitle>
            </CardHeader>
        </Card>
        <Card>
            <CardHeader className="p-4 pb-2">
                <CardDescription className="text-[10px] uppercase font-bold">Compliance</CardDescription>
                <CardTitle className="text-2xl font-mono">SOC2/HIPAA</CardTitle>
            </CardHeader>
        </Card>
      </div>

      <Tabs defaultValue="images" className="w-full">
        <div className="flex items-center justify-between border-b pb-1">
            <TabsList className="bg-transparent h-auto p-0 gap-6">
                <TabsTrigger value="images" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-2 px-0">
                    <ImageIcon className="mr-2 h-4 w-4" />Visual Nodes
                </TabsTrigger>
                <TabsTrigger value="blogs" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-2 px-0">
                    <FileText className="mr-2 h-4 w-4" />Synthetic Labels
                </TabsTrigger>
                <TabsTrigger value="data-scientist" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-2 px-0">
                    <Activity className="mr-2 h-4 w-4" />Lab Data
                </TabsTrigger>
                <TabsTrigger value="menu-descriptions" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none pb-2 px-0">
                    <ShieldCheck className="mr-2 h-4 w-4" />Audit Trails
                </TabsTrigger>
            </TabsList>
        </div>

        <TabsContent value="images" className="mt-6">
            <AssetGrid assets={imageAssets} />
        </TabsContent>
        <TabsContent value="blogs" className="mt-6">
            <AssetList assets={blogAssets} />
        </TabsContent>
        <TabsContent value="data-scientist" className="mt-6">
            <DataScientistView />
        </TabsContent>
        <TabsContent value="menu-descriptions" className="mt-6">
            <AssetList assets={menuAssets} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function DataScientistView() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="bg-muted/30 border-dashed">
            <CardHeader>
                <CardTitle className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                  <FileJson className="w-4 h-4 text-primary" /> Dataset JSON
                </CardTitle>
                <CardDescription className="text-xs">Proprietary structured labeling objects.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="bg-black/5 p-3 rounded font-mono text-[10px] text-muted-foreground mb-4">
                  {"{"} "node_id": "ND-891", "label": "KETO_SDR", "confidence": 0.998, "signals": [...] {"}"}
                </div>
                <Button variant="outline" size="sm" className="w-full">Download JSON</Button>
            </CardContent>
        </Card>
        <Card className="bg-muted/30 border-dashed">
            <CardHeader>
                <CardTitle className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                  <FileSpreadsheet className="w-4 h-4 text-green-500" /> Research CSV
                </CardTitle>
                <CardDescription className="text-xs">Flattened tabular consumption signals.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="bg-black/5 p-3 rounded font-mono text-[10px] text-muted-foreground mb-4">
                  timestamp,node_id,label,conf,lat,lng<br/>
                  2023-07-20,ND-891,KETO,0.99,1.3521,103.81
                </div>
                <Button variant="outline" size="sm" className="w-full">Download CSV</Button>
            </CardContent>
        </Card>
        <Card className="bg-muted/30 border-dashed">
            <CardHeader>
                <CardTitle className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                  <Terminal className="w-4 h-4" /> API Access Specs
                </CardTitle>
                <CardDescription className="text-xs">Direct endpoint configuration nodes.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="bg-black/5 p-3 rounded font-mono text-[10px] text-muted-foreground mb-4">
                  GET /v1/datasets/proj-1/nodes<br/>
                  Authorization: Bearer [TOKEN]
                </div>
                <Button variant="outline" size="sm" className="w-full">View API Docs</Button>
            </CardContent>
        </Card>
    </div>
  )
}

function AssetGrid({ assets }: { assets: Asset[] }) {
    if (assets.length === 0) return <EmptyState />;
    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {assets.map(asset => {
                const image = PlaceHolderImages.find(p => p.id === asset.imageId);
                return (
                    <Card key={asset.id} className="overflow-hidden group border shadow-sm hover:border-primary transition-colors">
                        <div className="relative h-48 w-full bg-black">
                            {image && (
                                <Image 
                                    src={image.imageUrl} 
                                    alt={asset.name} 
                                    fill 
                                    className="object-cover opacity-80 group-hover:scale-110 transition-transform duration-700" 
                                    data-ai-hint={image.imageHint}
                                />
                            )}
                            <div className="absolute top-2 left-2 px-1.5 py-0.5 bg-black/60 text-[8px] text-primary font-mono rounded backdrop-blur-md">
                                NODE_ID_{asset.id.toUpperCase()}
                            </div>
                        </div>
                         <CardHeader className="p-4">
                            <CardTitle className="text-sm font-bold truncate">{asset.name}</CardTitle>
                            <div className="flex items-center justify-between mt-2">
                                <p className="text-[10px] text-muted-foreground uppercase font-bold">confidence</p>
                                <p className="text-[10px] font-mono text-primary">99.2%</p>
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
        <div className="grid gap-4 md:grid-cols-2">
            {assets.map(asset => (
                 <Card key={asset.id} className="bg-muted/30">
                    <CardHeader className="pb-2">
                        <div className="flex justify-between items-start">
                            <CardTitle className="text-base font-bold leading-tight">{asset.name}</CardTitle>
                            <Badge variant="outline" className="text-[9px] font-mono shrink-0">LABEL_SET_V1</Badge>
                        </div>
                        <CardDescription className="text-[10px]">TIMESTAMP: {new Date(asset.createdAt).toISOString()}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="p-3 rounded bg-black/5 border font-mono text-xs text-muted-foreground line-clamp-4 leading-relaxed">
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
      <div className="text-center py-20 border-2 border-dashed rounded-xl bg-muted/10">
        <Activity className="w-10 h-10 text-muted-foreground mx-auto mb-4 opacity-20" />
        <h3 className="text-lg font-medium">Data Pipeline Empty</h3>
        <p className="text-sm text-muted-foreground">Trigger a scan deployment to populate this dataset.</p>
      </div>
    );
  }
