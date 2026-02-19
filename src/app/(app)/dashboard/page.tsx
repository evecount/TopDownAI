'use client';

import { useAuth } from '@/hooks/use-auth';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  ArrowUpRight, 
  Database, 
  BarChart3, 
  ShieldCheck, 
  Activity, 
  TrendingUp, 
  FileText, 
  Zap, 
  Download,
  Target,
  Globe,
  ScanLine
} from 'lucide-react';
import Link from 'next/link';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { RadialBar, RadialBarChart, PolarGrid, LabelList } from "recharts";

const chartData = [
  { vertical: "Keto", nodes: 1260, fill: "var(--color-keto)" },
  { vertical: "Celiac", nodes: 980, fill: "var(--color-celiac)" },
  { vertical: "Diabetic", nodes: 740, fill: "var(--color-diabetic)" },
  { vertical: "Vegan", nodes: 420, fill: "var(--color-vegan)" },
];

const chartConfig = {
  nodes: {
    label: "Data Nodes",
  },
  keto: {
    label: "Keto Vertical",
    color: "hsl(var(--primary))",
  },
  celiac: {
    label: "Celiac Vertical",
    color: "hsl(var(--accent))",
  },
  diabetic: {
    label: "Diabetic Vertical",
    color: "hsl(var(--chart-1))",
  },
  vegan: {
    label: "Vegan Vertical",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-8 pb-12">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary">System Online: Node Uplink Active</span>
          </div>
          <h1 className="text-4xl font-bold font-headline tracking-tight">Enterprise Hub</h1>
          <p className="text-muted-foreground mt-1">
            Welcome, {user.name}. Monitoring global consumption signals and proprietary data moats.
          </p>
        </div>
        <div className="flex items-center gap-3">
            <div className="hidden lg:flex flex-col items-end mr-4">
                <span className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest">Market Status</span>
                <span className="text-sm font-bold text-primary">AGGRESSIVE EXPANSION</span>
            </div>
            <Button size="lg" className="shadow-xl shadow-primary/20 font-bold group">
                <FileText className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
                Generate Intelligence Report
            </Button>
        </div>
      </div>

      {/* CORE METRICS */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard title="Total Data Nodes" value="1.28M" change="+14.2%" icon={Database} trend="up" />
        <MetricCard title="Visual Confidence" value="99.84%" change="Stable" icon={ShieldCheck} trend="neutral" />
        <MetricCard title="API Throughput" value="14.2k/s" change="+8%" icon={Zap} trend="up" />
        <MetricCard title="Market Coverage" value="64%" change="+2.4%" icon={Globe} trend="up" />
      </div>
      
      <div className="grid gap-6 lg:grid-cols-3">
        {/* DATASET VISUALIZATION - THE "STARBURST" CHART */}
        <Card className="lg:col-span-2 overflow-hidden border-2 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <div>
                    <CardTitle className="font-headline text-xl">Dataset Vertical Saturation</CardTitle>
                    <CardDescription>Visual distribution of proprietary research nodes across key dietary moats.</CardDescription>
                </div>
                <Button variant="outline" size="sm" className="h-8 gap-1">
                    <Download className="w-3 h-3" />
                    Export Weights
                </Button>
            </CardHeader>
            <CardContent className="pt-4 flex flex-col items-center">
                <ChartContainer config={chartConfig} className="mx-auto aspect-square w-full max-w-[400px]">
                  <RadialBarChart
                    data={chartData}
                    startAngle={180}
                    endAngle={0}
                    innerRadius={80}
                    outerRadius={160}
                  >
                    <ChartTooltip
                      cursor={false}
                      content={<ChartTooltipContent hideLabel nameKey="vertical" />}
                    />
                    <PolarGrid gridType="circle" />
                    <RadialBar dataKey="nodes" background>
                      <LabelList
                        position="insideStart"
                        dataKey="vertical"
                        className="fill-white capitalize font-bold text-[10px]"
                        fontSize={11}
                      />
                    </RadialBar>
                  </RadialBarChart>
                </ChartContainer>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full mt-4">
                    {chartData.map((item) => (
                        <div key={item.vertical} className="flex flex-col p-3 rounded-lg bg-muted/30 border border-dashed">
                            <span className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest">{item.vertical}</span>
                            <span className="text-lg font-mono font-bold">{(item.nodes / 10).toFixed(1)}k</span>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>

        {/* MARKET SIGNALS FEED */}
        <Card className="bg-muted/30 flex flex-col">
            <CardHeader>
                <CardTitle className="text-sm font-headline flex items-center gap-2 uppercase tracking-tighter">
                    <Target className="w-4 h-4 text-primary" />
                    Live Market Signals
                </CardTitle>
                <CardDescription className="text-[10px]">REAL-TIME TELEMETRY FEED</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 space-y-6">
                <SignalItem 
                    title="CPG Vertical Shift" 
                    content="Spoon Guru expansion in EU markets confirmed. Moat strategy: Pivot to Diabetic-Friendly imagery."
                    time="14m ago"
                />
                <SignalItem 
                    title="Procurement Forecast" 
                    content="High-fidelity scans indicate 12% rise in Oat Milk substitution intent across SG retail nodes."
                    time="1h ago"
                />
                <SignalItem 
                    title="R&D Anomaly" 
                    content="Unusual visual signal in Vegan/Keto overlap detected. Potential new sub-market emerging in high-tier bistro data."
                    time="3h ago"
                />
            </CardContent>
            <CardFooter className="pt-0">
                <Button variant="ghost" className="w-full text-xs text-muted-foreground" asChild>
                    <Link href="/projects">View All Research Nodes <ArrowUpRight className="ml-2 w-3 h-3"/></Link>
                </Button>
            </CardFooter>
        </Card>
      </div>

      {/* QUICK DEPLOYMENT LINK */}
      <Card className="bg-primary/5 border-primary/20 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-10">
              <Zap className="w-32 h-32 text-primary" />
          </div>
          <CardHeader>
              <CardTitle className="font-headline text-2xl">Initialize New Deployment</CardTitle>
              <CardDescription className="max-w-2xl">
                  Ready to expand your data moat? Deploy a new visual labeling engine to a consumer segment and start capturing proprietary consumption signals.
              </CardDescription>
          </CardHeader>
          <CardContent>
              <Button size="lg" className="shadow-lg shadow-primary/20" asChild>
                  <Link href="/visual-studio">Launch Deployment Demo <ScanLine className="ml-2 w-4 h-4"/></Link>
              </Button>
          </CardContent>
      </Card>
    </div>
  );
}

function MetricCard({ title, value, change, icon: Icon, trend }: { title: string; value: string; change: string; icon: any; trend: 'up' | 'down' | 'neutral' }) {
    return (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              {title}
            </CardTitle>
            <Icon className="h-4 w-4 text-primary opacity-70" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-mono">{value}</div>
            <p className={cn(
                "text-[10px] font-bold mt-1 uppercase",
                trend === 'up' ? "text-green-500" : trend === 'down' ? "text-destructive" : "text-muted-foreground"
            )}>
              {change} {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '•'}
            </p>
          </CardContent>
        </Card>
    )
}

function SignalItem({ title, content, time }: { title: string; content: string; time: string }) {
    return (
        <div className="border-l-2 border-primary pl-4 space-y-1">
            <div className="flex justify-between items-center">
                <p className="text-[10px] font-bold uppercase tracking-widest">{title}</p>
                <span className="text-[9px] text-muted-foreground font-mono">{time}</span>
            </div>
            <p className="text-[11px] text-muted-foreground italic leading-relaxed">"{content}"</p>
        </div>
    )
}

function cn(...inputs: any[]) {
    return inputs.filter(Boolean).join(' ');
}
