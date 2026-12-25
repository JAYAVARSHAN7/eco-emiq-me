import type { LucideIcon } from 'lucide-react';

interface Feature {
    icon: LucideIcon;
    title: string;
    text: string;
}

export default function FeatureGrid({ features }: { features: readonly Feature[] }) {
    return (
        <div className="mt-8 grid gap-5 md:grid-cols-2">
            {features.map(({ icon: Icon, title, text }) => (
                <article
                    key={title}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-700 dark:bg-slate-800"
                >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-slate-950 dark:text-white">
                        {title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                        {text}
                    </p>
                </article>
            ))}
        </div>
    );
}
