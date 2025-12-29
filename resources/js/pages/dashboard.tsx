import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Activity } from 'lucide-react';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import { type SharedData } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function Dashboard({ studentCount }: { studentCount: number }) {
    const { auth } = usePage<SharedData>().props;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

            {/* Background Effects */}
            <div className="fixed inset-0 -z-10 h-full w-full overflow-hidden pointer-events-none">
                <PlaceholderPattern className="absolute inset-0 h-full w-full opacity-[0.02] text-blue-600" />
                <div className="absolute top-[-10%] right-[-5%] h-[500px] w-[500px] rounded-full bg-blue-500/5 blur-[120px]" />
                <div className="absolute bottom-[-10%] left-[-5%] h-[500px] w-[500px] rounded-full bg-blue-600/5 blur-[120px]" />
            </div>

            <div className="flex h-full flex-1 flex-col gap-8 p-4 md:p-8">
                <div className="flex flex-col gap-2">
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">Welcome back, {auth.user.name}</h1>
                    <p className="text-muted-foreground">Here's an overview of your student management system.</p>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-sm hover:shadow-md transition-all">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                            <Users className="h-4 w-4 text-blue-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{studentCount}</div>
                            <p className="text-xs text-muted-foreground">Registered in database</p>
                        </CardContent>
                    </Card>

                    <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-sm hover:shadow-md transition-all">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">System Role</CardTitle>
                            <Activity className="h-4 w-4 text-orange-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold capitalize">{auth.user.role || 'Admin'}</div>
                            <p className="text-xs text-muted-foreground">Full access granted</p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-4 md:grid-cols-1">
                    <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-md border-t-4 border-t-blue-600">
                        <CardHeader>
                            <CardTitle>Recent Activity</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-col gap-4 text-sm text-muted-foreground">
                                <div className="flex items-center gap-4">
                                    <div className="h-2 w-2 rounded-full bg-blue-500" />
                                    <p>System initialized and running</p>
                                    <span className="ml-auto text-xs">Now</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
