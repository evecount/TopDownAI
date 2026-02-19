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
import { ArrowUpRight, Database, BarChart3, ShieldCheck, Activity, TrendingUp, Info } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-headline">Enterprise Hub</h1>
          <p className="text-muted-foreground">
            Welcome, {user.name}. Monitoring your data stream and research assets.
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
            <TrendingUp className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold text-primary uppercase tracking-widest">Market Status: Aggressive</span>
        </div>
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
      
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="hover:border-primary transition-colors cursor-pointer md:col-span-2">
            <Link href="/visual-studio">
                <CardHeader>
                    <CardTitle className="font-headline flex items-center justify-between">
                        Deployment Demo
                        <ArrowUpRight className="w-5 h-5 text-muted-foreground"/>
                    </CardTitle>
                    <CardDescription>Test the real-time labeling engine on live dishes to generate high-fidelity CPG data.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-primary w-2/3" />
                    </div>
                    <p className="text-[10px] mt-2 uppercase text-muted-foreground font-bold tracking-widest">Dataset saturation: 67%</p>
                </CardContent>
            </Link>
        </Card>
        
        <Card className="bg-muted/30">
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-headline flex items-center gap-2 uppercase tracking-tighter">
                    <Info className="w-4 h-4 text-primary" />
                    Market Signals
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-3">
                    <div className="border-l-2 border-primary pl-3">
                        <p className="text-xs font-bold uppercase">CPG Shift</p>
                        <p className="text-[10px] text-muted-foreground italic">Competitor "Spoon Guru" expanding in EU markets. Focus on Celiac data.</p>
                    </div>
                    <div className="border-l-2 border-primary pl-3">
                        <p className="text-xs font-bold uppercase">Clinical Demand</p>
                        <p className="text-[10px] text-muted-foreground italic">Increased demand for Keto-compliance imagery for diabetic clinical trials.</p>
                    </div>
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}