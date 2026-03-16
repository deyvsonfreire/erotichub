import { LucideIcon, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface StatsCardProps {
    title: string;
    value: string | number;
    change?: number;
    changeLabel?: string;
    icon?: LucideIcon;
    iconColor?: string;
    iconBg?: string;
}

export default function StatsCard({
    title,
    value,
    change,
    changeLabel = 'vs período anterior',
    icon: Icon,
    iconColor = 'text-[#E25352]',
    iconBg = 'bg-[#E25352]/10'
}: StatsCardProps) {
    const getTrendIcon = () => {
        if (change === undefined || change === 0) {
            return <Minus className="w-4 h-4 text-gray-400" />;
        }
        if (change > 0) {
            return <TrendingUp className="w-4 h-4 text-[#45A049]" />;
        }
        return <TrendingDown className="w-4 h-4 text-[#E25352]" />;
    };

    const getChangeColor = () => {
        if (change === undefined || change === 0) return 'text-gray-500';
        return change > 0 ? 'text-[#45A049]' : 'text-[#E25352]';
    };

    return (
        <div className="bg-white rounded-2xl p-6 shadow-card">
            <div className="flex items-start justify-between mb-4">
                <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
                    <p className="text-3xl font-bold text-gray-900">{value}</p>
                </div>
                {Icon && (
                    <div className={`w-12 h-12 rounded-xl ${iconBg} flex items-center justify-center`}>
                        <Icon className={`w-6 h-6 ${iconColor}`} />
                    </div>
                )}
            </div>

            {change !== undefined && (
                <div className="flex items-center gap-2">
                    {getTrendIcon()}
                    <span className={`text-sm font-medium ${getChangeColor()}`}>
                        {change > 0 ? '+' : ''}{change}%
                    </span>
                    <span className="text-sm text-gray-400">{changeLabel}</span>
                </div>
            )}
        </div>
    );
}
