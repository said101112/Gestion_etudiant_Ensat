import { AuthLogo } from '@/components/auth-logo-custom';
import { AuthTabs } from '@/components/auth-tabs';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import { Spinner } from '@/components/ui/spinner';
import { register } from '@/routes';
import { request } from '@/routes/password';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import { auth } from '@/lib/firebase';
import {
    signInWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup,
    UserCredential
} from 'firebase/auth';

interface LoginProps {
    status?: string;
    canResetPassword?: boolean;
    canRegister?: boolean;
}

export default function Login({ status, canResetPassword, canRegister }: LoginProps) {
    const signupUrl = register().url;
    const resetPasswordUrl = request().url;
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleFirebaseLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setProcessing(true);
        setError(null);

        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            await sendTokenToLaravel(userCredential);
        } catch (err: any) {
            console.error(err);
            setError(err.message || 'Email or password incorrect');
            setProcessing(false);
        }
    };

    const handleGoogleLogin = async () => {
        setProcessing(true);
        setError(null);
        const provider = new GoogleAuthProvider();

        try {
            const userCredential = await signInWithPopup(auth, provider);
            await sendTokenToLaravel(userCredential);
        } catch (err: any) {
            console.error(err);
            setError(err.message || 'Google authentication failed');
            setProcessing(false);
        }
    };

    const sendTokenToLaravel = async (userCredential: UserCredential) => {
        const idToken = await userCredential.user.getIdToken();

        router.post('/auth/firebase', {
            idToken: idToken
        }, {
            onFinish: () => setProcessing(false),
            onError: (errors) => {
                setError(Object.values(errors)[0] as string);
            }
        });
    };

    return (
        <section className="relative h-screen w-full overflow-hidden bg-background flex flex-col items-center justify-center">
            <Head title="Log in" />

            <PlaceholderPattern className="absolute top-0 left-0 -z-10 h-full w-full opacity-[0.03] text-blue-600" />
            <div className="absolute top-[-10%] right-[-10%] -z-10 h-[500px] w-[500px] rounded-full bg-blue-500/5 blur-[120px]" />
            <div className="absolute bottom-[-10%] left-[-10%] -z-10 h-[500px] w-[500px] rounded-full bg-blue-600/5 blur-[120px]" />

            <div className="relative z-10 w-full px-4 sm:max-w-[400px] flex flex-col gap-8">
                <div className="flex flex-col items-center gap-6 text-center">
                    <AuthLogo />

                    <div className="flex flex-col gap-2">
                        <h1 className="text-3xl font-bold tracking-tight text-foreground">Welcome back</h1>
                        <p className="text-muted-foreground text-pretty">Please enter your details to log in to your account.</p>
                    </div>

                    <div className="w-full max-w-[320px]">
                        <AuthTabs active="login" loginUrl="#" signupUrl={signupUrl} />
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

                <div className="grid gap-6">
                    <form onSubmit={handleFirebaseLogin} className="flex flex-col gap-6">
                        <div className="grid gap-5">
                            <div className="grid gap-2">
                                <Label htmlFor="email" className="text-sm font-semibold text-foreground">Email</Label>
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

                            <div className="grid gap-2">
                                <div className="flex items-center justify-between">
                                    <Label htmlFor="password" className="text-sm font-semibold text-foreground">Password</Label>
                                    {canResetPassword && (
                                        <Button variant="link" size="sm" className="px-0 text-blue-600 hover:text-blue-700 font-bold" asChild>
                                            <a href={resetPasswordUrl}>Forgot password?</a>
                                        </Button>
                                    )}
                                </div>
                                <Input
                                    id="password"
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="h-12 rounded-xl border-border/60 bg-background/50 backdrop-blur-sm focus-visible:ring-blue-600/20 focus-visible:border-blue-600 transition-all"
                                />
                            </div>
                        </div>

                        <div className="flex items-center space-x-2">
                            <Checkbox id="remember" className="rounded-md border-border/60 data-[state=checked]:bg-blue-600" />
                            <Label htmlFor="remember" className="text-sm font-medium text-muted-foreground leading-none cursor-pointer">
                                Remember for 30 days
                            </Label>
                        </div>

                        <Button
                            type="submit"
                            size="lg"
                            className="h-12 w-full rounded-xl bg-blue-600 font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-700 hover:shadow-blue-700/30 active:scale-[0.98]"
                            disabled={processing}
                        >
                            {processing ? <Spinner className="mr-2 h-4 w-4" /> : null}
                            Sign in
                        </Button>
                    </form>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-border/60" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
                        </div>
                    </div>

                    <Button
                        variant="outline"
                        type="button"
                        size="lg"
                        className="h-12 w-full rounded-xl border-border/60 bg-background/50 font-semibold transition-all hover:bg-muted active:scale-[0.98]"
                        onClick={handleGoogleLogin}
                        disabled={processing}
                    >
                        {processing ? <Spinner className="mr-2 h-4 w-4" /> : (
                            <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                                <path
                                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                    fill="#4285F4"
                                />
                                <path
                                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                    fill="#34A853"
                                />
                                <path
                                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.26.81-.58z"
                                    fill="#FBBC05"
                                />
                                <path
                                    d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                    fill="#EA4335"
                                />
                            </svg>
                        )}
                        Google
                    </Button>
                </div>

                <div className="flex justify-center gap-1.5 text-center text-sm">
                    <span className="text-muted-foreground">Don't have an account?</span>
                    <Button variant="link" className="h-auto p-0 font-bold text-blue-600 hover:text-blue-700" asChild>
                        <a href={signupUrl}>Sign up</a>
                    </Button>
                </div>
            </div>

            <div className="absolute bottom-6 left-0 right-0 flex justify-center text-[10px] text-muted-foreground/40 uppercase tracking-widest font-semibold">
                © {new Date().getFullYear()} ENSA Tanger • Student Management System
            </div>
        </section>
    );
}