export interface AttentionItem {
    asset: string;
    signal: string;
    priority: string;
    tone: 'rose' | 'amber' | 'emerald';
}

export default function AttentionQueue({ items }: { items: readonly AttentionItem[] }) {
    return (
        <section
            aria-label="Asset attention queue"
            className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur sm:p-6"
        >
            <div className="flex items-center justify-between border-b border-white/10 pb-4 text-sm">
                <span className="font-semibold text-slate-300">Asset attention queue</span>
                <span className="flex items-center gap-1.5 text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-300" /> Example
                </span>
            </div>
            <ul className="space-y-4 pt-5">
                {items.map((item) => (
                    <QueueItem key={item.asset} {...item} />
                ))}
            </ul>
        </section>
    );
}

function QueueItem({ asset, signal, priority, tone }: AttentionItem) {
    const styles = {
        rose: 'bg-rose-400/15 text-rose-200 ring-rose-300/25',
        amber: 'bg-amber-400/15 text-amber-200 ring-amber-300/25',
        emerald: 'bg-emerald-400/15 text-emerald-200 ring-emerald-300/25',
    };
    return (
        <li className="flex items-center justify-between gap-3">
            <div>
                <p className="font-semibold text-white">{asset}</p>
                <p className="mt-0.5 text-xs text-slate-400">{signal}</p>
            </div>
            <span className={`rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${styles[tone]}`}>
                {priority}
            </span>
        </li>
    );
}
