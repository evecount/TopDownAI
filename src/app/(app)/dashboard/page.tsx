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
    <div className="space-y-10 pb-20 max-w-7xl mx-auto">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="text-left">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-[0.4em] text-primary">System Online: Node Uplink Active</span>
          </div>
          <h1 className="text-5xl font-bold font-headline tracking-tight">Enterprise Hub</h1>
          <p className="text-xl text-muted-foreground mt-2">
            Welcome, {user.name}. Monitoring global consumption signals and proprietary data moats.
          </p>
        </div>
        <div className="flex items-center gap-4">
            <div className="hidden lg:flex flex-col items-end mr-6">
                <span className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Market Status</span>
                <span className="text-base font-bold text-primary">AGGRESSIVE EXPANSION</span>
            </div>
            <Button size="lg" className="h-14 px-8 text-lg shadow-2xl shadow-primary/20 font-bold group">
                <FileText className="w-5 h-5 mr-3 group-hover:rotate-12 transition-transform" />
                Generate Intelligence Report
            </Button>
        </div>
      </div>

      {/* CORE METRICS */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard title="Total Data Nodes" value="1.28M" change="+14.2%" icon={Database} trend="up" />
        <MetricCard title="Visual Confidence" value="99.84%" change="Stable" icon={ShieldCheck} trend="neutral" />
        <MetricCard title="API Throughput" value="14.2k/s" change="+8%" icon={Zap} trend="up" />
        <MetricCard title="Market Coverage" value="64%" change="+2.4%" icon={Globe} trend="up" />
      </div>
      
      <div className="grid gap-8 lg:grid-cols-3">
        {/* DATASET VISUALIZATION - THE "STARBURST" CHART */}
        <Card className="lg:col-span-2 overflow-hidden border-2 shadow-md">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 p-8">
                <div className="text-left">
                    <CardTitle className="font-headline text-2xl">Dataset Vertical Saturation</CardTitle>
                    <CardDescription className="text-lg">Visual distribution of proprietary research nodes across key dietary moats.</CardDescription>
                </div>
                <Button variant="outline" size="lg" className="h-10 gap-2 font-bold">
                    <Download className="w-4 h-4" />
                    Export Weights
                </Button>
            </CardHeader>
            <CardContent className="pt-4 flex flex-col items-center pb-8">
                <ChartContainer config={chartConfig} className="mx-auto aspect-square w-full max-w-[450px]">
                  <RadialBarChart
                    data={chartData}
                    startAngle={180}
                    endAngle={0}
                    innerRadius={100}
                    outerRadius={200}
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
                        className="fill-white capitalize font-bold text-xs"
                        fontSize={14}
                      />
                    </RadialBar>
                  </RadialBarChart>
                </ChartContainer>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 w-full mt-8 px-8">
                    {chartData.map((item) => (
                        <div key={item.vertical} className="flex flex-col p-5 rounded-xl bg-muted/30 border border-dashed text-left">
                            <span className="text-xs font-bold uppercase text-muted-foreground tracking-[0.2em] mb-1">{item.vertical}</span>
                            <span className="text-2xl font-mono font-bold text-foreground">{(item.nodes / 10).toFixed(1)}k</span>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>

        {/* MARKET SIGNALS FEED */}
        <Card className="bg-muted/30 flex flex-col border-2">
            <CardHeader className="p-8 pb-4">
                <CardTitle className="text-lg font-headline flex items-center gap-3 uppercase tracking-tighter text-left">
                    <Target className="w-5 h-5 text-primary" />
                    Live Market Signals
                </CardTitle>
                <CardDescription className="text-xs font-bold tracking-[0.2em] text-left">REAL-TIME TELEMETRY FEED</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 space-y-10 p-8 pt-6">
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
            <CardFooter className="p-8 pt-0">
                <Button variant="ghost" className="w-full text-base font-bold text-muted-foreground hover:text-primary h-12" asChild>
                    <Link href="/projects">View All Research Nodes <ArrowUpRight className="ml-2 w-4 h-4"/></Link>
                </Button>
            </CardFooter>
        </Card>
      </div>

      {/* QUICK DEPLOYMENT LINK */}
      <Card className="bg-primary/5 border-primary/20 overflow-hidden relative border-2">
          <div className="absolute top-0 right-0 p-12 opacity-10">
              <Zap className="w-48 h-48 text-primary" />
          </div>
          <CardHeader className="p-10 text-left">
              <CardTitle className="font-headline text-3xl mb-2">Initialize New Deployment</CardTitle>
              <CardDescription className="max-w-3xl text-xl leading-relaxed">
                  Ready to expand your data moat? Deploy a new visual labeling engine to a consumer segment and start capturing proprietary consumption signals.
              </CardDescription>
          </CardHeader>
          <CardContent className="p-10 pt-0">
              <Button size="lg" className="h-14 px-10 text-xl shadow-2xl shadow-primary/20 font-bold" asChild>
                  <Link href="/visual-studio">Launch Deployment Demo <ScanLine className="ml-3 w-6 h-6"/></Link>
              </Button>
          </CardContent>
      </Card>
    </div>
  );
}

function MetricCard({ title, value, change, icon: Icon, trend }: { title: string; value: string; change: string; icon: any; trend: 'up' | 'down' | 'neutral' }) {
    return (
        <Card className="border-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 p-6">
            <CardTitle className="text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground text-left">
              {title}
            </CardTitle>
            <Icon className="h-6 w-6 text-primary opacity-70" />
          </CardHeader>
          <CardContent className="p-6 pt-0 text-left">
            <div className="text-4xl font-bold font-mono text-foreground">{value}</div>
            <p className={cn(
                "text-sm font-bold mt-2 uppercase tracking-widest",
                trend === 'up' ? "text-green-600" : trend === 'down' ? "text-destructive" : "text-muted-foreground"
            )}>
              {change} {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '•'}
            </p>
          </CardContent>
        </Card>
    )
}

function SignalItem({ title, content, time }: { title: string; content: string; time: string }) {
    return (
        <div className="border-l-4 border-primary pl-6 space-y-2 text-left">
            <div className="flex justify-between items-center">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-foreground">{title}</p>
                <span className="text-xs text-muted-foreground font-mono">{time}</span>
            </div>
            <p className="text-base text-muted-foreground italic leading-relaxed font-medium">"{content}"</p>
        </div>
    )
}

function cn(...inputs: any[]) {
    return inputs.filter(Boolean).join(' ');
}
