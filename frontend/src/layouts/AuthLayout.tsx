import type { ReactNode } from 'react';
import { Sparkles, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

const publicLinks = [
    { to: '/home', label: 'Home' },
    { to: '/pricing', label: 'Pricing' },
    { to: '/how-it-compares', label: 'Compare' },
    { to: '/trust', label: 'Trust' },
];

interface AuthLayoutProps {
    children: ReactNode;
    desktopDescription: string;
    mobileDescription: string;
    features: readonly { icon: LucideIcon; text: string }[];
    showMobileFeatures?: boolean;
}

export default function AuthLayout({
    children,
    desktopDescription,
    mobileDescription,
    features,
    showMobileFeatures = false,
}: AuthLayoutProps) {
    return (
        <div className="min-h-[100dvh] flex flex-col lg:flex-row bg-slate-950">
            {/* Desktop brand panel */}
            <div className="hidden lg:flex lg:w-[46%] xl:w-[50%] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950" />
                <div
                    className="absolute inset-0 opacity-[0.07]"
                    style={{
                        backgroundImage:
                            'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                        backgroundSize: '32px 32px',
                    }}
                />
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-0 w-80 h-80 bg-teal-400/10 rounded-full blur-3xl" />

                <div className="relative z-10 flex flex-col justify-between p-12 xl:p-16 w-full">
                    <div>
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-emerald-200/90 backdrop-blur-sm">
                            <Sparkles className="w-3.5 h-3.5" />
                            Emission Monitoring Platform
                        </div>
                        <h1 className="mt-8 text-5xl xl:text-6xl font-black tracking-tight text-white">
                            EMIQ
                        </h1>
                        <p className="mt-4 text-lg text-slate-300 max-w-md leading-relaxed">
                            {desktopDescription}
                        </p>
                    </div>

                    <ul className="space-y-4">
                        {features.map(({ icon: Icon, text }) => (
                            <li key={text} className="flex items-center gap-3 text-slate-300">
                                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 border border-white/10">
                                    <Icon className="w-4 h-4 text-emerald-400" />
                                </span>
                                <span className="text-sm">{text}</span>
                            </li>
                        ))}
                    </ul>

                    <p className="text-xs text-slate-500">
                        © 2026 EMIQ · Built for a sustainable future
                    </p>
                </div>
            </div>

            {/* Mobile hero */}
            <div className="lg:hidden relative overflow-hidden shrink-0">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950" />
                <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl" />
                <div
                    className="absolute inset-0 opacity-[0.06]"
                    style={{
                        backgroundImage:
                            'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                        backgroundSize: '24px 24px',
                    }}
                />

                <div className="relative z-10 px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-10">
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-emerald-200/90">
                        <Sparkles className="w-3 h-3" />
                        Emission Monitoring
                    </div>
                    <h1 className="mt-4 text-4xl font-black tracking-tight text-white">EMIQ</h1>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed max-w-xs">
                        {mobileDescription}
                    </p>

                    {showMobileFeatures && (
                        <div className="mt-5 flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                            {features.map(({ icon: Icon, text }) => (
                                <span
                                    key={text}
                                    className="inline-flex shrink-0 snap-start items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-200"
                                >
                                    <Icon className="w-3 h-3 text-emerald-400" />
                                    {text}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Form panel — sheet on mobile, side panel on desktop */}
            <div className="flex-1 flex flex-col min-h-0 lg:min-h-[100dvh] bg-white dark:bg-slate-900 rounded-t-[1.75rem] lg:rounded-none -mt-5 lg:mt-0 shadow-[0_-12px_40px_rgba(0,0,0,0.25)] lg:shadow-none overflow-y-auto overscroll-contain">
                <div className="flex-1 flex items-start lg:items-center justify-center px-4 sm:px-6 py-6 sm:py-10 lg:px-10 pb-[max(5.5rem,env(safe-area-inset-bottom))]">
                    <div className="w-full max-w-md animate-slide-in">
                        {children}
                        <nav
                            aria-label="Explore EMIQ"
                            className="mt-5 sm:mt-6 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-slate-400"
                        >
                            {publicLinks.map(({ to, label }) => (
                                <Link
                                    key={to}
                                    to={to}
                                    className="py-1 hover:text-emerald-600 transition-colors touch-manipulation"
                                >
                                    {label}
                                </Link>
                            ))}
                        </nav>
                    </div>
                </div>
            </div>
        </div>
    );
}
