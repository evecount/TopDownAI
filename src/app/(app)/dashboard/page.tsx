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
import { ArrowUpRight, Database, BarChart3, ShieldCheck, Activity } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Enterprise Hub</h1>
        <p className="text-muted-foreground">
          Welcome, {user.name}. Monitoring your data stream and research assets.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Data Points
            </CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,284</div>
            <p className="text-xs text-muted-foreground">
              +12% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Research Assets</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42</div>
            <p className="text-xs text-muted-foreground">
              Labels generated
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">API Health</CardTitle>
            <ShieldCheck className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">99.9%</div>
            <p className="text-xs text-muted-foreground">
              Stable connection
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Compliance</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">100%</div>
            <p className="text-xs text-muted-foreground">
              Audit ready
            </p>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="hover:border-primary transition-colors cursor-pointer">
            <Link href="/visual-studio">
                <CardHeader>
                    <CardTitle className="font-headline flex items-center justify-between">
                        Deployment Demo
                        <ArrowUpRight className="w-5 h-5 text-muted-foreground"/>
                    </CardTitle>
                    <CardDescription>Test the real-time labeling engine on live dishes.</CardDescription>
                </CardHeader>
            </Link>
        </Card>
        <Card className="hover:border-primary transition-colors cursor-pointer">
            <Link href="/projects">
                <CardHeader>
                    <CardTitle className="font-headline flex items-center justify-between">
                        Dataset Library
                        <ArrowUpRight className="w-5 h-5 text-muted-foreground"/>
                    </CardTitle>
                    <CardDescription>Review and export your high-fidelity labeled recipes.</CardDescription>
                </CardHeader>
            </Link>
        </Card>
      </div>
    </div>
  );
}
