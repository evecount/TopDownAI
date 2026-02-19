'use client';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { clients, users } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/use-auth';
import { ShieldAlert, BarChart, Users, Globe2, Target } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function AdminPage() {
    const { user } = useAuth();

    if (user.role !== 'admin') {
        return (
            <div className="flex flex-col items-center justify-center h-full text-center">
                <ShieldAlert className="w-16 h-16 text-destructive mb-4" />
                <h1 className="text-2xl font-bold font-headline">Access Denied</h1>
                <p className="text-muted-foreground">You do not have permission to view this page.</p>
            </div>
        )
    }

  const competitors = [
    { name: 'Spoon Guru', focus: 'Retailer Dietary Compliance', threat: 'High', region: 'Europe/US' },
    { name: 'Label Insight', focus: 'CPG Product Transparency', threat: 'Moderate', region: 'Global' },
    { name: 'Passio.ai', focus: 'Mobile AI SDKs', threat: 'Medium', region: 'US' },
    { name: 'Pinto (SPINS)', focus: 'Grocery Structured Data', threat: 'Moderate', region: 'US' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Enterprise Management</h1>
        <p className="text-muted-foreground">
          System oversight and market intelligence for Eve Count Singapore.
        </p>
      </div>

      <Tabs defaultValue="clients">
        <TabsList className="grid w-full grid-cols-2 max-w-[400px]">
          <TabsTrigger value="clients">
            <Users className="w-4 h-4 mr-2" />
            Clients
          </TabsTrigger>
          <TabsTrigger value="intelligence">
            <Target className="w-4 h-4 mr-2" />
            Market Intelligence
          </TabsTrigger>
        </TabsList>

        <TabsContent value="clients" className="mt-6">
            <Card>
                <CardHeader>
                    <CardTitle>Client Pipeline</CardTitle>
                    <CardDescription>Review client profiles and their active data usage.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Company</TableHead>
                        <TableHead>Admin User</TableHead>
                        <TableHead>Plan</TableHead>
                        <TableHead className="text-right">Image Usage</TableHead>
                        <TableHead className="text-right">Post Usage</TableHead>
                        <TableHead className="text-right">Description Usage</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {clients.map((client) => {
                            const clientAdmin = users.find(u => u.id === client.adminUserId);
                            return (
                                <TableRow key={client.id}>
                                    <TableCell className="font-medium">{client.companyName}</TableCell>
                                    <TableCell>{clientAdmin ? clientAdmin.name : 'N/A'}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className="capitalize">{client.plan}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">{client.usage.images}</TableCell>
                                    <TableCell className="text-right">{client.usage.posts}</TableCell>
                                    <TableCell className="text-right">{client.usage.descriptions}</TableCell>
                                </TableRow>
                            )
                        })}
                    </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </TabsContent>

        <TabsContent value="intelligence" className="mt-6">
            <div className="grid gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Globe2 className="w-5 h-5 text-primary" />
                            Competitive Landscape
                        </CardTitle>
                        <CardDescription>Key players in the nutritional data-labeling and CPG intelligence space.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Competitor</TableHead>
                                    <TableHead>Primary Focus</TableHead>
                                    <TableHead>Region</TableHead>
                                    <TableHead className="text-right">Threat Level</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {competitors.map((comp) => (
                                    <TableRow key={comp.name}>
                                        <TableCell className="font-bold">{comp.name}</TableCell>
                                        <TableCell>{comp.focus}</TableCell>
                                        <TableCell>{comp.region}</TableCell>
                                        <TableCell className="text-right">
                                            <Badge variant={comp.threat === 'High' ? 'destructive' : 'secondary'}>
                                                {comp.threat}
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                <Card className="bg-primary/5 border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-primary font-headline">Eve Count Strategic Advantage</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid gap-4 md:grid-cols-3">
                            <div className="p-4 rounded-lg bg-background border">
                                <h4 className="font-bold text-sm mb-1 uppercase tracking-tighter">Real-Time Intent</h4>
                                <p className="text-xs text-muted-foreground">Unlike Label Insight's static DB, we capture active consumer dietary shifts via scans.</p>
                            </div>
                            <div className="p-4 rounded-lg bg-background border">
                                <h4 className="font-bold text-sm mb-1 uppercase tracking-tighter">Synthetic Correction</h4>
                                <p className="text-xs text-muted-foreground">Our AI doesn't just label; it modifies plates to generate "Corrected Future Variants" for R&D.</p>
                            </div>
                            <div className="p-4 rounded-lg bg-background border">
                                <h4 className="font-bold text-sm mb-1 uppercase tracking-tighter">Singapore Rigor</h4>
                                <p className="text-xs text-muted-foreground">Compliance with Singaporean data ethical standards provides a unique moat in high-trust markets.</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}