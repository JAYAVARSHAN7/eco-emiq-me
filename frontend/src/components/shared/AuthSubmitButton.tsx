import type { LucideIcon } from 'lucide-react';

interface AuthSubmitButtonProps {
    icon: LucideIcon;
    label: string;
    pendingLabel: string;
    pending: boolean;
}

export default function AuthSubmitButton({
    icon: Icon,
    label,
    pendingLabel,
    pending,
}: AuthSubmitButtonProps) {
    return (
        <button
            type="submit"
            disabled={pending}
            aria-busy={pending}
            className="w-full min-h-[48px] relative overflow-hidden rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 active:scale-[0.98] text-white font-semibold py-3.5 transition-all shadow-lg shadow-emerald-600/25 hover:shadow-emerald-500/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 flex items-center justify-center gap-2 touch-manipulation"
        >
            {pending ? (
                <span
                    aria-hidden="true"
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full motion-safe:animate-spin"
                />
            ) : (
                <Icon aria-hidden="true" className="w-5 h-5" />
            )}
            {pending ? pendingLabel : label}
        </button>
    );
}
