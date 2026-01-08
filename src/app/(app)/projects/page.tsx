'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { projects } from '@/lib/data';
import { useAuth } from '@/hooks/use-auth';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ProjectsPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('active');

  const userProjects = projects.filter((p) => p.orgId === user.orgId);
  const filteredProjects = userProjects.filter((p) => p.status === activeTab);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Projects</h1>
        <p className="text-muted-foreground">
          Organize your generated content by project.
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="archived">Archived</TabsTrigger>
        </TabsList>
        <TabsContent value="active" className="mt-6">
          <ProjectGrid projects={filteredProjects} />
        </TabsContent>
        <TabsContent value="archived" className="mt-6">
          <ProjectGrid projects={filteredProjects} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function ProjectGrid({ projects: projectList }: { projects: typeof projects }) {
  if (projectList.length === 0) {
    return (
      <div className="text-center py-16 border-2 border-dashed rounded-lg">
        <h3 className="text-lg font-medium">No projects found.</h3>
        <p className="text-sm text-muted-foreground">Create a new project to get started.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {projectList.map((project) => {
        const projectImage = PlaceHolderImages.find((p) => p.id === project.imageId);
        return (
          <Link href={`/projects/${project.id}`} key={project.id} className="block group">
            <Card className="overflow-hidden h-full transition-all group-hover:shadow-lg group-hover:-translate-y-1">
              <div className="relative h-48 w-full">
                {projectImage && (
                    <Image
                    src={projectImage.imageUrl}
                    alt={project.name}
                    fill
                    className="object-cover"
                    data-ai-hint={projectImage.imageHint}
                  />
                )}
              </div>
              <CardHeader>
                <CardTitle className="font-headline text-xl">{project.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <Badge variant={project.status === 'active' ? 'secondary' : 'outline'}>
                  {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                </Badge>
              </CardContent>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}
