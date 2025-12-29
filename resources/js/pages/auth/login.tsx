import { AuthLogo } from '@/components/auth-logo-custom';
import { AuthTabs } from '@/components/auth-tabs';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import { Spinner } from '@/components/ui/spinner';
import { login, register } from '@/routes';
import { request } from '@/routes/password';
import { store } from '@/routes/login';
import { Form, Head } from '@inertiajs/react';

interface LoginProps {
    status?: string;
    canResetPassword?: boolean;
    canRegister?: boolean;
}

export default function Login({ status, canResetPassword, canRegister }: LoginProps) {
    const loginUrl = '#'; 
    const signupUrl = register().url;
    const resetPasswordUrl = request().url;

    return (
        // CHANGES HERE: 
        // 1. h-screen: Forces the section to be exactly the height of the window.
        // 2. overflow-hidden: Disables scrolling completely.
        // 3. flex items-center justify-center: Centers the content perfectly.
        // 4. Removed padding (py-12, md:pt-24) to let flexbox handle vertical alignment.
        <section className="relative h-screen w-full overflow-hidden bg-background flex flex-col items-center justify-center">
            <Head title="Log in" />

            {/* Background Elements */}
            <PlaceholderPattern className="absolute top-0 left-0 -z-10 h-full w-full opacity-[0.03] text-blue-600" />
            <div className="absolute top-[-10%] right-[-10%] -z-10 h-[500px] w-[500px] rounded-full bg-blue-500/5 blur-[120px]" />
            <div className="absolute bottom-[-10%] left-[-10%] -z-10 h-[500px] w-[500px] rounded-full bg-blue-600/5 blur-[120px]" />

            {/* Main Content Container */}
            {/* Added px-4 for mobile safety margins */}
            <div className="relative z-10 w-full px-4 sm:max-w-[400px] flex flex-col gap-8">
                <div className="flex flex-col items-center gap-6 text-center">
                    <AuthLogo />

                    <div className="flex flex-col gap-2">
                        <h1 className="text-3xl font-bold tracking-tight text-foreground">Welcome back</h1>
                        <p className="text-muted-foreground text-pretty">Please enter your details to log in to your account.</p>
                    </div>

                    <div className="w-full max-w-[320px]">
                        <AuthTabs active="login" loginUrl={loginUrl} signupUrl={signupUrl} />
                    </div>
                </div>

                {status && (
                    <div className="rounded-lg bg-emerald-50 p-4 text-sm font-medium text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400">
                        {status}
                    </div>
                )}

                <Form
                    action={store.url()}
                    method="post"
                    resetOnSuccess={['password']}
                    disableWhileProcessing
                    className="flex flex-col gap-6"
                >
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-5">
                                <div className="grid gap-2">
                                    <Label htmlFor="email" className="text-sm font-semibold text-foreground">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        required
                                        autoFocus
                                        tabIndex={1}
                                        autoComplete="email"
                                        name="email"
                                        placeholder="name@ensa.ac.ma"
                                        className="h-12 rounded-xl border-border/60 bg-background/50 backdrop-blur-sm focus-visible:ring-blue-600/20 focus-visible:border-blue-600 transition-all"
                                    />
                                    <InputError message={errors.email} />
                                </div>

                                <div className="grid gap-2">
                                    <div className="flex items-center justify-between">
                                        <Label htmlFor="password" className="text-sm font-semibold text-foreground">Password</Label>
                                        {canResetPassword && (
                                            <Button variant="link" size="sm" className="px-0 text-blue-600 hover:text-blue-700 font-bold" asChild>
                                                <a href={resetPasswordUrl} tabIndex={4}>Forgot password?</a>
                                            </Button>
                                        )}
                                    </div>
                                    <Input
                                        id="password"
                                        type="password"
                                        required
                                        tabIndex={2}
                                        autoComplete="current-password"
                                        name="password"
                                        placeholder="••••••••"
                                        className="h-12 rounded-xl border-border/60 bg-background/50 backdrop-blur-sm focus-visible:ring-blue-600/20 focus-visible:border-blue-600 transition-all"
                                    />
                                    <InputError message={errors.password} />
                                </div>
                            </div>

                            <div className="flex items-center space-x-2">
                                <Checkbox id="remember" name="remember" className="rounded-md border-border/60 data-[state=checked]:bg-blue-600" />
                                <Label htmlFor="remember" className="text-sm font-medium text-muted-foreground leading-none cursor-pointer">
                                    Remember for 30 days
                                </Label>
                            </div>

                            <Button
                                type="submit"
                                size="lg"
                                className="h-12 w-full rounded-xl bg-blue-600 font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-700 hover:shadow-blue-700/30 active:scale-[0.98]"
                                tabIndex={3}
                                disabled={processing}
                            >
                                {processing ? <Spinner className="mr-2 h-4 w-4" /> : null}
                                Sign in
                            </Button>
                        </>
                    )}
                </Form>

                <div className="flex justify-center gap-1.5 text-center text-sm">
                    <span className="text-muted-foreground">Don't have an account?</span>
                    <Button variant="link" className="h-auto p-0 font-bold text-blue-600 hover:text-blue-700" asChild>
                        <a href={signupUrl}>Sign up</a>
                    </Button>
                </div>
            </div>

            {/* Footer fixed to bottom */}
            <div className="absolute bottom-6 left-0 right-0 flex justify-center text-[10px] text-muted-foreground/40 uppercase tracking-widest font-semibold">
                © {new Date().getFullYear()} ENSA Tanger • Student Management System
            </div>
        </section>
    );
}