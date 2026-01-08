import { notFound } from 'next/navigation';
import { projects, assets as allAssets } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { FileText, ImageIcon, MenuSquare } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Asset } from '@/lib/types';

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = projects.find((p) => p.id === params.id);

  if (!project) {
    notFound();
  }

  const projectAssets = allAssets.filter((a) => a.projectId === project.id);
  const imageAssets = projectAssets.filter((a) => a.type === 'image');
  const blogAssets = projectAssets.filter((a) => a.type === 'blog');
  const menuAssets = projectAssets.filter((a) => a.type === 'menu_description');

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-4">
            <h1 className="text-3xl font-bold font-headline">{project.name}</h1>
            <Badge variant={project.status === 'active' ? 'secondary' : 'outline'}>
                {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
            </Badge>
        </div>
        <p className="text-muted-foreground">
          Browse all assets associated with this project.
        </p>
      </div>

      <Tabs defaultValue="images">
        <TabsList>
          <TabsTrigger value="images"><ImageIcon className="mr-2 h-4 w-4" />Images</TabsTrigger>
          <TabsTrigger value="blogs"><FileText className="mr-2 h-4 w-4" />Blog Posts</TabsTrigger>
          <TabsTrigger value="menu-descriptions"><MenuSquare className="mr-2 h-4 w-4" />Menu Descriptions</TabsTrigger>
        </TabsList>
        <TabsContent value="images" className="mt-6">
            <AssetGrid assets={imageAssets} />
        </TabsContent>
        <TabsContent value="blogs" className="mt-6">
            <AssetList assets={blogAssets} />
        </TabsContent>
        <TabsContent value="menu-descriptions" className="mt-6">
            <AssetList assets={menuAssets} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function AssetGrid({ assets }: { assets: Asset[] }) {
    if (assets.length === 0) return <EmptyState />;
    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {assets.map(asset => {
                const image = PlaceHolderImages.find(p => p.id === asset.imageId);
                return (
                    <Card key={asset.id} className="overflow-hidden">
                        <div className="relative h-56 w-full">
                            {image && <Image src={image.imageUrl} alt={asset.name} fill className="object-cover" data-ai-hint={image.imageHint}/>}
                        </div>
                         <CardHeader>
                            <CardTitle className="text-base truncate">{asset.name}</CardTitle>
                            <CardDescription>Created on {new Date(asset.createdAt).toLocaleDateString()}</CardDescription>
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
        <div className="space-y-4">
            {assets.map(asset => (
                 <Card key={asset.id}>
                    <CardHeader>
                        <CardTitle className="text-lg">{asset.name}</CardTitle>
                        <CardDescription>Created on {new Date(asset.createdAt).toLocaleDateString()}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground line-clamp-3">{asset.content}</p>
                    </CardContent>
                 </Card>
            ))}
        </div>
    )
}


function EmptyState() {
    return (
      <div className="text-center py-16 border-2 border-dashed rounded-lg">
        <h3 className="text-lg font-medium">No assets found.</h3>
        <p className="text-sm text-muted-foreground">Generate new assets to see them here.</p>
      </div>
    );
  }
