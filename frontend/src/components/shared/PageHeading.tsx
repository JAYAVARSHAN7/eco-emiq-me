import type { ReactNode } from 'react';

interface PageHeadingProps {
    title: string;
    description?: ReactNode;
}

export default function PageHeading({ title, description }: PageHeadingProps) {
    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{title}</h1>
            {description && <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">{description}</p>}
        </div>
    );
}
