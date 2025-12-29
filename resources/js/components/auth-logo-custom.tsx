import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import { cn } from '@/lib/utils';

interface AuthLogoProps {
    className?: string;
}

export function AuthLogo({ className }: AuthLogoProps) {
    return (
        <div className={cn("relative flex items-center justify-center p-4", className)}>
            <div className="absolute inset-0 z-0 flex items-center justify-center">
                <PlaceholderPattern className="size-48 opacity-[0.05] text-blue-500" />
            </div>
            <div className="absolute inset-0 z-0 bg-blue-500/5 blur-3xl rounded-full" />
            <img
                src="/images/logo.png"
                alt="ENSA Tanger Logo"
                className="relative z-10 h-14 md:h-20 w-auto drop-shadow-sm transition-transform duration-300 hover:scale-105"
            />
        </div>
    );
}
