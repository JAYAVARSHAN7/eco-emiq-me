import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

const badgeStyles = {
    info: 'bg-blue-100 text-blue-700',
    success: 'bg-success-100 text-success-700 uppercase',
};

interface MetricCardProps {
    icon: LucideIcon;
    label: string;
    value: ReactNode;
    color: string;
    subtitle?: string;
    badge?: string;
    badgeTone?: keyof typeof badgeStyles;
}

export default function MetricCard({
    icon: Icon,
    label,
    value,
    color,
    subtitle,
    badge,
    badgeTone = 'info',
}: MetricCardProps) {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between gap-2 mb-4">
                <div className={`p-3 rounded-lg bg-gray-100 dark:bg-gray-700 ${color}`}>
                    <Icon aria-hidden="true" className="w-6 h-6" />
                </div>
                {badge && (
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${badgeStyles[badgeTone]}`}>
                        {badge}
                    </span>
                )}
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{label}</p>
            <p className={`text-2xl font-bold mt-1 ${color}`}>{value}</p>
            {subtitle && <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{subtitle}</p>}
        </div>
    );
}
