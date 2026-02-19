'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { projects, assets } from '@/lib/data';
import { useAuth } from '@/hooks/use-auth';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Search, Database, ArrowUpRight, Microscope, Factory, Activity, Filter, Download, Plus, FileJson, FileSpreadsheet } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

export default function ProjectsPage() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-headline text-foreground">Enterprise Dataset Library</h1>
          <p className="text-muted-foreground">
            Manage your high-fidelity research assets and labeled training sets.
          </p>
        </div>
        <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Bulk Export
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem className="gap-2">
                  <FileJson className="w-4 h-4 text-primary" /> Export all as JSON
                </DropdownMenuItem>
                <DropdownMenuItem className="gap-2">
                  <FileSpreadsheet className="w-4 h-4 text-green-500" /> Export all as CSV
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Initialize Set
            </Button>
        </div>
      </div>

      {/* SEARCH AND FILTER BAR */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
                placeholder="Search research nodes..." 
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
        <Button variant="outline" className="gap-2">
            <Filter className="w-4 h-4" />
            Vertical: All
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredProjects.map((project) => {
          const projectImage = PlaceHolderImages.find(p => p.id === project.imageId);
          const projectAssets = assets.filter(a => a.projectId === project.id);
          const progressValue = project.status === 'active' ? 78 : 100;

          return (
            <Card key={project.id} className="group overflow-hidden hover:border-primary transition-all duration-300">
                <div className="relative h-48 w-full overflow-hidden bg-black">
                    {projectImage && (
                        <Image 
                            src={projectImage.imageUrl} 
                            alt={project.name} 
                            fill 
                            className="object-cover opacity-70 group-hover:scale-105 transition-transform duration-500"
                            data-ai-hint={projectImage.imageHint}
                        />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    
                    {/* HUD OVERLAY */}
                    <div className="absolute top-3 left-3 flex gap-2">
                         <Badge variant="outline" className="bg-black/40 backdrop-blur-md text-primary border-primary/30 text-[10px] uppercase font-mono">
                            ID: {project.id.toUpperCase()}
                        </Badge>
                    </div>
                    
                    <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                        <div className="flex items-center gap-2">
                             <div className={cn("w-2 h-2 rounded-full", project.status === 'active' ? "bg-green-500 animate-pulse" : "bg-muted-foreground")} />
                             <span className="text-[10px] text-white font-bold uppercase tracking-widest">{project.status} UPLINK</span>
                        </div>
                        <div className="flex gap-1">
                            <Microscope className="w-3 h-3 text-white/60" />
                            <Factory className="w-3 h-3 text-white/60" />
                        </div>
                    </div>
                </div>

                <CardHeader className="pb-2">
                    <div className="flex items-start justify-between gap-2">
                        <CardTitle className="text-xl font-headline group-hover:text-primary transition-colors leading-tight">{project.name}</CardTitle>
                        <Link href={`/projects/${project.id}`}>
                            <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                        </Link>
                    </div>
                    <CardDescription className="line-clamp-1">Data Vertical: {project.id === 'proj-2' ? 'Clinical Nutrition' : 'Retail R&D'}</CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4">
                    <div className="space-y-1.5">
                        <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider">
                            <span>Saturation</span>
                            <span className="text-primary">{progressValue}%</span>
                        </div>
                        <Progress value={progressValue} className="h-1" />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 rounded-lg bg-muted/40 border">
                            <p className="text-[9px] uppercase font-bold text-muted-foreground tracking-widest mb-1">Nodes</p>
                            <p className="text-lg font-bold font-mono">{projectAssets.length}</p>
                        </div>
                        <div className="p-3 rounded-lg bg-muted/40 border">
                            <p className="text-[9px] uppercase font-bold text-muted-foreground tracking-widest mb-1">Confidence</p>
                            <p className="text-lg font-bold font-mono">{project.status === 'active' ? '98.4%' : '99.9%'}</p>
                        </div>
                    </div>
                </CardContent>

                <CardFooter className="pt-0 flex gap-2">
                    <Button variant="ghost" size="sm" className="w-full text-xs" asChild>
                         <Link href={`/projects/${project.id}`}>Inspect Set</Link>
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="icon" className="h-8 w-8 shrink-0">
                            <Download className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                         <DropdownMenuItem className="gap-2"><FileJson className="w-3 h-3"/> JSON</DropdownMenuItem>
                         <DropdownMenuItem className="gap-2"><FileSpreadsheet className="w-3 h-3"/> CSV</DropdownMenuItem>
                         <DropdownMenuItem className="gap-2"><Database className="w-3 h-3"/> .bin weights</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                </CardFooter>
            </Card>
          );
        })}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-24 border-2 border-dashed rounded-xl">
            <Database className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
            <h3 className="text-lg font-medium">No datasets found matching your query.</h3>
            <p className="text-sm text-muted-foreground">Adjust your filters or search terms to find specific research nodes.</p>
        </div>
      )}
    </div>
  );
}

function cn(...inputs: any[]) {
    return inputs.filter(Boolean).join(' ');
}
