import { AuthLogo } from '@/components/auth-logo-custom';
import { AuthTabs } from '@/components/auth-tabs';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import { Spinner } from '@/components/ui/spinner';
import { login } from '@/routes';
import { store } from '@/routes/register';
import { Form, Head } from '@inertiajs/react';

export default function Register() {
    const loginUrl = login().url;
    const signupUrl = '#'; 

    return (
        // 1. h-screen & overflow-hidden : Bloque le scroll
        // 2. flex justify-center : Centre tout verticalement
        <section className="relative h-screen w-full overflow-hidden bg-background flex flex-col items-center justify-center">
            <Head title="Register" />

            <PlaceholderPattern className="absolute top-0 left-0 -z-10 h-full w-full opacity-[0.03] text-blue-600" />
            <div className="absolute top-[-10%] right-[-10%] -z-10 h-[500px] w-[500px] rounded-full bg-blue-500/5 blur-[120px]" />
            <div className="absolute bottom-[-10%] left-[-10%] -z-10 h-[500px] w-[500px] rounded-full bg-blue-600/5 blur-[120px]" />

            {/* CONTENEUR PRINCIPAL COMPACTÉ */}
            {/* gap-8 est réduit à gap-4 pour gagner de l'espace vertical */}
            <div className="relative z-10 w-full px-4 sm:max-w-[400px] flex flex-col gap-4">
                
                {/* EN-TÊTE COMPACTÉ */}
                {/* gap-6 réduit à gap-3 */}
                <div className="flex flex-col items-center gap-3 text-center">
                    {/* On peut réduire visuellement le logo si nécessaire via CSS global, mais ici on gère l'espace autour */}
                    <div className="scale-90 transform"> 
                        <AuthLogo />
                    </div>

                    <div className="flex flex-col gap-1">
                        <h1 className="text-2xl font-bold tracking-tight text-foreground">Create account</h1>
                        <p className="text-sm text-muted-foreground text-pretty">Enter your details to create an account.</p>
                    </div>

                    <div className="w-full max-w-[320px]">
                        <AuthTabs active="signup" loginUrl={loginUrl} signupUrl={signupUrl} />
                    </div>
                </div>

                <Form
                    action={store.url()}
                    method="post"
                    resetOnSuccess={['password', 'password_confirmation']}
                    disableWhileProcessing
                    className="flex flex-col gap-4" // Réduit de gap-6 à gap-4
                >
                    {({ processing, errors }) => (
                        <>
                            {/* GRILLE D'INPUTS COMPACTÉE */}
                            {/* gap-5 réduit à gap-2.5 */}
                            <div className="grid gap-2.5">
                                <div className="grid gap-1.5">
                                    <Label htmlFor="name" className="text-xs font-semibold text-foreground">Full Name</Label>
                                    <Input
                                        id="name"
                                        type="text"
                                        required
                                        autoFocus
                                        tabIndex={1}
                                        autoComplete="name"
                                        name="name"
                                        placeholder="Prénom Nom"
                                        // h-12 réduit à h-10 (40px)
                                        className="h-10 rounded-lg border-border/60 bg-background/50 backdrop-blur-sm focus-visible:ring-blue-600/20 focus-visible:border-blue-600 transition-all text-sm"
                                    />
                                    <InputError message={errors.name} />
                                </div>

                                <div className="grid gap-1.5">
                                    <Label htmlFor="email" className="text-xs font-semibold text-foreground">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        required
                                        tabIndex={2}
                                        autoComplete="email"
                                        name="email"
                                        placeholder="name@ensa.ac.ma"
                                        className="h-10 rounded-lg border-border/60 bg-background/50 backdrop-blur-sm focus-visible:ring-blue-600/20 focus-visible:border-blue-600 transition-all text-sm"
                                    />
                                    <InputError message={errors.email} />
                                </div>

                                <div className="grid gap-1.5">
                                    <Label htmlFor="password" className="text-xs font-semibold text-foreground">Password</Label>
                                    <Input
                                        id="password"
                                        type="password"
                                        required
                                        tabIndex={3}
                                        autoComplete="new-password"
                                        name="password"
                                        placeholder="••••••••"
                                        className="h-10 rounded-lg border-border/60 bg-background/50 backdrop-blur-sm focus-visible:ring-blue-600/20 focus-visible:border-blue-600 transition-all text-sm"
                                    />
                                    <InputError message={errors.password} />
                                </div>

                                <div className="grid gap-1.5">
                                    <Label htmlFor="password_confirmation" className="text-xs font-semibold text-foreground">Confirm Password</Label>
                                    <Input
                                        id="password_confirmation"
                                        type="password"
                                        required
                                        tabIndex={4}
                                        autoComplete="new-password"
                                        name="password_confirmation"
                                        placeholder="••••••••"
                                        className="h-10 rounded-lg border-border/60 bg-background/50 backdrop-blur-sm focus-visible:ring-blue-600/20 focus-visible:border-blue-600 transition-all text-sm"
                                    />
                                    <InputError message={errors.password_confirmation} />
                                </div>
                            </div>

                            <Button
                                type="submit"
                                size="lg"
                                // h-12 réduit à h-10 pour matcher les inputs
                                className="h-10 w-full rounded-lg bg-blue-600 font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-700 hover:shadow-blue-700/30 active:scale-[0.98]"
                                tabIndex={5}
                                disabled={processing}
                            >
                                {processing ? <Spinner className="mr-2 h-4 w-4" /> : null}
                                Create account
                            </Button>
                        </>
                    )}
                </Form>

                <div className="flex justify-center gap-1.5 text-center text-xs">
                    <span className="text-muted-foreground">Already have an account?</span>
                    <Button variant="link" className="h-auto p-0 font-bold text-blue-600 hover:text-blue-700" asChild>
                        <a href={loginUrl}>Log in</a>
                    </Button>
                </div>
            </div>

            {/* Footer positionné plus bas pour ne pas gêner */}
            <div className="absolute bottom-2 left-0 right-0 flex justify-center text-[10px] text-muted-foreground/40 uppercase tracking-widest font-semibold">
                © {new Date().getFullYear()} ENSA Tanger
            </div>
        </section>
    );
}