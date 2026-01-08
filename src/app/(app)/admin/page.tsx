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
import { ShieldAlert } from 'lucide-react';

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

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Admin Client Overview</h1>
        <p className="text-muted-foreground">
          A comprehensive list of all registered clients.
        </p>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>All Clients</CardTitle>
            <CardDescription>Review client profiles and their usage of the site.</CardDescription>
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
    </div>
  );
}
