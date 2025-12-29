import { cn } from '@/lib/utils';
import { Link } from '@inertiajs/react';

interface AuthTabsProps {
    active: 'login' | 'signup';
    loginUrl: string;
    signupUrl: string;
}

export function AuthTabs({ active, loginUrl, signupUrl }: AuthTabsProps) {
    return (
        <div className="inline-flex w-full items-center justify-center rounded-xl bg-muted/50 p-1 backdrop-blur-sm border border-border/50">
            <Link
                href={loginUrl}
                className={cn(
                    "flex-1 rounded-lg px-4 py-2 text-center text-sm font-semibold transition-all duration-200",
                    active === 'login'
                        ? "bg-background text-foreground shadow-md ring-1 ring-black/5"
                        : "text-muted-foreground hover:text-foreground hover:bg-background/30"
                )}
            >
                Log in
            </Link>
            <Link
                href={signupUrl}
                className={cn(
                    "flex-1 rounded-lg px-4 py-2 text-center text-sm font-semibold transition-all duration-200",
                    active === 'signup'
                        ? "bg-background text-foreground shadow-md ring-1 ring-black/5"
                        : "text-muted-foreground hover:text-foreground hover:bg-background/30"
                )}
            >
                Sign up
            </Link>
        </div>
    );
}
