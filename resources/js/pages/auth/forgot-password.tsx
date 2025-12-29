import { Head, Link } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { useState } from 'react';
import { auth } from '@/lib/firebase';
import { sendPasswordResetEmail } from 'firebase/auth';

import { AuthLogo } from '@/components/auth-logo-custom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';

export default function ForgotPassword({ status: initialStatus }: { status?: string }) {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState(initialStatus);
    const [error, setError] = useState<string | null>(null);
    const [processing, setProcessing] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setProcessing(true);
        setStatus(undefined);
        setError(null);

        try {
            await sendPasswordResetEmail(auth, email);
            setStatus('Password reset link sent to your email.');
            setProcessing(false);
        } catch (err: any) {
            console.error(err);
            setError(err.message || 'Failed to send reset email.');
            setProcessing(false);
        }
    };

    return (
        <section className="relative h-screen w-full overflow-hidden bg-background flex flex-col items-center justify-center">
            <Head title="Forgot Password" />

            <PlaceholderPattern className="absolute top-0 left-0 -z-10 h-full w-full opacity-[0.03] text-blue-600" />
            <div className="absolute top-[-10%] right-[-10%] -z-10 h-[500px] w-[500px] rounded-full bg-blue-500/5 blur-[120px]" />
            <div className="absolute bottom-[-10%] left-[-10%] -z-10 h-[500px] w-[500px] rounded-full bg-blue-600/5 blur-[120px]" />

            <div className="relative z-10 w-full px-4 sm:max-w-[400px] flex flex-col gap-8">
                <div className="flex flex-col items-center gap-6 text-center">
                    <AuthLogo />

                    <div className="flex flex-col gap-2">
                        <h1 className="text-3xl font-bold tracking-tight text-foreground">Forgot password?</h1>
                        <p className="text-muted-foreground text-pretty">
                            Enter your email address to receive a password reset link.
                        </p>
                    </div>
                </div>

                {status && (
                    <div className="rounded-lg bg-emerald-50 p-4 text-sm font-medium text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400">
                        {status}
                    </div>
                )}

                {error && (
                    <div className="rounded-lg bg-destructive/10 p-4 text-sm font-medium text-destructive">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div className="grid gap-2">
                        <Label htmlFor="email" className="text-sm font-semibold text-foreground">Email address</Label>
                        <Input
                            id="email"
                            type="email"
                            required
                            autoFocus
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@ensa.ac.ma"
                            className="h-12 rounded-xl border-border/60 bg-background/50 backdrop-blur-sm focus-visible:ring-blue-600/20 focus-visible:border-blue-600 transition-all"
                        />
                    </div>

                    <Button
                        type="submit"
                        size="lg"
                        className="h-12 w-full rounded-xl bg-blue-600 font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-700 hover:shadow-blue-700/30 active:scale-[0.98]"
                        disabled={processing}
                    >
                        {processing ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : null}
                        Send reset link
                    </Button>
                </form>

                <div className="flex justify-center gap-1.5 text-center text-sm">
                    <span className="text-muted-foreground">Remember your password?</span>
                    <Button variant="link" className="h-auto p-0 font-bold text-blue-600 hover:text-blue-700" asChild>
                        <Link href="/login">Back to log in</Link>
                    </Button>
                </div>
            </div>

            <div className="absolute bottom-6 left-0 right-0 flex justify-center text-[10px] text-muted-foreground/40 uppercase tracking-widest font-semibold">
                © {new Date().getFullYear()} ENSA Tanger • Student Management System
            </div>
        </section>
    );
}
