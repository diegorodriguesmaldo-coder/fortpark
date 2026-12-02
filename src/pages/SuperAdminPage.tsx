import { useSuperAdmin } from '@/hooks/use-super-admin';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

export default function SuperAdminPage() {
 const { tenants, loading } = useSuperAdmin();

 if (loading) {
 return <div className="flex justify-center p-10"><Loader2 className="animate-spin" /></div>;
 }

 return (
 <div className="space-y-6">
 <h1 className="text-2xl font-bold">Super Admin - Gestão de Tenants</h1>
 <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
 {tenants.map((tenant) => (
 <Card key={tenant.id}>
 <CardHeader>
 <CardTitle>{tenant.name}</CardTitle>
 </CardHeader>
 <CardContent>
 <p className="text-sm text-muted-foreground">Slug: {tenant.slug}</p>
 <p className="text-xs text-muted-foreground">ID: {tenant.id}</p>
 <Button variant="outline" className="mt-4 w-full">Gerenciar</Button>
 </CardContent>
 </Card>
 ))}
 </div>
 </div>
 );
}
