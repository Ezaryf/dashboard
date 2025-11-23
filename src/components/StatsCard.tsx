import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import { clsx } from 'clsx';

interface StatsCardProps {
    title: string;
    value: string | number;
    change?: number;
    trend?: 'up' | 'down' | 'neutral';
    icon?: React.ElementType;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, change, trend, icon: Icon }) => {
    return (
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 dark:bg-gray-800 dark:ring-white/10">
            <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
                {Icon && <Icon className="h-5 w-5 text-gray-400" />}
            </div>
            <div className="mt-4 flex items-baseline justify-between">
                <p className="text-3xl font-semibold text-gray-900 dark:text-white">{value}</p>
                {change !== undefined && (
                    <div className={clsx(
                        "flex items-center text-sm font-medium",
                        trend === 'up' ? "text-green-600 dark:text-green-400" :
                            trend === 'down' ? "text-red-600 dark:text-red-400" :
                                "text-gray-500 dark:text-gray-400"
                    )}>
                        {trend === 'up' && <ArrowUpRight className="mr-1 h-4 w-4" />}
                        {trend === 'down' && <ArrowDownRight className="mr-1 h-4 w-4" />}
                        {trend === 'neutral' && <Minus className="mr-1 h-4 w-4" />}
                        {Math.abs(change)}%
                    </div>
                )}
            </div>
        </div>
    );
};

export default StatsCard;
