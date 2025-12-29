import { AuthLogo } from '@/components/auth-logo-custom';
import { AuthTabs } from '@/components/auth-tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import { Spinner } from '@/components/ui/spinner';
import { login } from '@/routes';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import { auth } from '@/lib/firebase';
import { createUserWithEmailAndPassword, updateProfile, UserCredential } from 'firebase/auth';

export default function Register() {
    const loginUrl = login().url;
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleFirebaseRegister = async (e: React.FormEvent) => {
        e.preventDefault();

        if (password !== passwordConfirmation) {
            setError("Passwords do not match");
            return;
        }

        setProcessing(true);
        setError(null);

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            await updateProfile(userCredential.user, { displayName: name });
            await sendTokenToLaravel(userCredential);
        } catch (err: any) {
            console.error(err);
            setError(err.message || 'Registration failed');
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
            <Head title="Register" />

            <PlaceholderPattern className="absolute top-0 left-0 -z-10 h-full w-full opacity-[0.03] text-blue-600" />
            <div className="absolute top-[-10%] right-[-10%] -z-10 h-[500px] w-[500px] rounded-full bg-blue-500/5 blur-[120px]" />
            <div className="absolute bottom-[-10%] left-[-10%] -z-10 h-[500px] w-[500px] rounded-full bg-blue-600/5 blur-[120px]" />

            <div className="relative z-10 w-full px-4 sm:max-w-[400px] flex flex-col gap-4">

                <div className="flex flex-col items-center gap-3 text-center">
                    <div className="scale-90 transform">
                        <AuthLogo />
                    </div>

                    <div className="flex flex-col gap-1">
                        <h1 className="text-2xl font-bold tracking-tight text-foreground">Create account</h1>
                        <p className="text-sm text-muted-foreground text-pretty">Enter your details to create an account.</p>
                    </div>

                    <div className="w-full max-w-[320px]">
                        <AuthTabs active="signup" loginUrl={loginUrl} signupUrl="#" />
                    </div>
                </div>

                {error && (
                    <div className="rounded-lg bg-destructive/10 p-3 text-sm font-medium text-destructive">
                        {error}
                    </div>
                )}

                <form onSubmit={handleFirebaseRegister} className="flex flex-col gap-4">
                    <div className="grid gap-2.5">
                        <div className="grid gap-1.5">
                            <Label htmlFor="name" className="text-xs font-semibold text-foreground">Full Name</Label>
                            <Input
                                id="name"
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Prénom Nom"
                                className="h-10 rounded-lg border-border/60 bg-background/50 backdrop-blur-sm focus-visible:ring-blue-600/20 focus-visible:border-blue-600 transition-all text-sm"
                            />
                        </div>

                        <div className="grid gap-1.5">
                            <Label htmlFor="email" className="text-xs font-semibold text-foreground">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="name@ensa.ac.ma"
                                className="h-10 rounded-lg border-border/60 bg-background/50 backdrop-blur-sm focus-visible:ring-blue-600/20 focus-visible:border-blue-600 transition-all text-sm"
                            />
                        </div>

                        <div className="grid gap-1.5">
                            <Label htmlFor="password" className="text-xs font-semibold text-foreground">Password</Label>
                            <Input
                                id="password"
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="h-10 rounded-lg border-border/60 bg-background/50 backdrop-blur-sm focus-visible:ring-blue-600/20 focus-visible:border-blue-600 transition-all text-sm"
                            />
                        </div>

                        <div className="grid gap-1.5">
                            <Label htmlFor="password_confirmation" className="text-xs font-semibold text-foreground">Confirm Password</Label>
                            <Input
                                id="password_confirmation"
                                type="password"
                                required
                                value={passwordConfirmation}
                                onChange={(e) => setPasswordConfirmation(e.target.value)}
                                placeholder="••••••••"
                                className="h-10 rounded-lg border-border/60 bg-background/50 backdrop-blur-sm focus-visible:ring-blue-600/20 focus-visible:border-blue-600 transition-all text-sm"
                            />
                        </div>
                    </div>

                    <Button
                        type="submit"
                        size="lg"
                        className="h-10 w-full rounded-lg bg-blue-600 font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-700 hover:shadow-blue-700/30 active:scale-[0.98]"
                        disabled={processing}
                    >
                        {processing ? <Spinner className="mr-2 h-4 w-4" /> : null}
                        Create account
                    </Button>
                </form>

                <div className="flex justify-center gap-1.5 text-center text-xs">
                    <span className="text-muted-foreground">Already have an account?</span>
                    <Button variant="link" className="h-auto p-0 font-bold text-blue-600 hover:text-blue-700" asChild>
                        <a href={loginUrl}>Log in</a>
                    </Button>
                </div>
            </div>

            <div className="absolute bottom-2 left-0 right-0 flex justify-center text-[10px] text-muted-foreground/40 uppercase tracking-widest font-semibold">
                © {new Date().getFullYear()} ENSA Tanger
            </div>
        </section>
    );
}