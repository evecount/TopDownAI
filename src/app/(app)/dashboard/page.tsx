
'use client';

import { useAuth } from '@/hooks/use-auth';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { projects, assets, conversations } from '@/lib/data';
import { ArrowUpRight, Library, Mail, Package } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();
  const userProjects = projects.filter(p => p.orgId === user.orgId);
  const userAssets = assets.filter(a => userProjects.some(p => p.id === a.projectId));
  const unreadMessages = conversations.reduce((acc, c) => acc + c.unreadCount, 0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Welcome back, {user.name}!</h1>
        <p className="text-muted-foreground">
          Here&apos;s a quick overview of your workspace.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Projects
            </CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userProjects.filter(p => p.status === 'active').length}</div>
            <p className="text-xs text-muted-foreground">
              {userProjects.length} total projects
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Assets</CardTitle>
            <Library className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{userAssets.length}</div>
            <p className="text-xs text-muted-foreground">
              Images, blogs, and descriptions
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Unread Messages</CardTitle>
            <Mail className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{unreadMessages}</div>
            <p className="text-xs text-muted-foreground">
              From your account manager
            </p>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
            <CardTitle className="font-headline">Quick Start</CardTitle>
            <CardDescription>Jump right into content creation with our AI tools.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
            <Link href="/copy-engine" className="block">
                <Card className="h-full hover:border-primary transition-colors">
                    <CardHeader>
                        <CardTitle className="text-xl font-headline flex items-center justify-between">
                            Copy Engine
                            <ArrowUpRight className="w-5 h-5 text-muted-foreground"/>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">Generate SEO-optimized blog posts and menu descriptions in seconds.</p>
                    </CardContent>
                </Card>
            </Link>
            <Link href="/visual-studio" className="block">
                 <Card className="h-full hover:border-primary transition-colors">
                    <CardHeader>
                        <CardTitle className="text-xl font-headline flex items-center justify-between">
                            AI Visual Studio
                            <ArrowUpRight className="w-5 h-5 text-muted-foreground"/>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">Transform your food photos into professional, top-down flat-lays.</p>
                    </CardContent>
                </Card>
            </Link>
        </CardContent>
      </Card>
    </div>
  );
}
