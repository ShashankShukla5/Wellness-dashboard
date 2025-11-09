import { TrendingUpIcon, TrendingDownIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string | number;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  subtitle?: string;
  className?: string;
  showMiniTrend?: boolean;
  miniTrendData?: number[];
}

export default function StatsCard({
  title,
  value,
  trend,
  subtitle,
  className,
  showMiniTrend = false,
  miniTrendData = [],
}: StatsCardProps) {
  const formatValue = (val: string | number) => {
    if (typeof val === "number") {
      if (val >= 1000000) {
        return `${(val / 1000000).toFixed(1)}M`;
      } else if (val >= 1000) {
        return `${(val / 1000).toFixed(1)}K`;
      }
      return val.toLocaleString();
    }
    return val;
  };

  const generateMiniTrendPath = (data: number[]) => {
    if (data.length < 2) return "";

    const width = 70;
    const height = 24;
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;

    const points = data.map((value, index) => {
      const x = (index / (data.length - 1)) * width;
      const y = height - ((value - min) / range) * height;
      return `${x},${y}`;
    });

    return `M ${points.join(" L ")}`;
  };

  return (
    <div
      className={cn(
        "bg-white rounded-lg border border-gray-200 p-4 hover:shadow-lg transition-all duration-200 group cursor-pointer relative overflow-hidden",
        "hover:border-indigo-300 hover:shadow-indigo-100/50",
        className
      )}
    >
      {/* Figma Design System Layout */}
      <div className="space-y-2">
        {/* Bold Top Label - Figma Typography */}
        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">
          {title}
        </p>

        {/* Value and Trend - Centered Layout */}
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold text-gray-900 tracking-tight">
            {formatValue(value)}
          </h3>

          {trend && (
            <div
              className={cn(
                "flex items-center space-x-1 text-xs font-bold px-2 py-1 rounded",
                trend.isPositive
                  ? "text-emerald-600 bg-emerald-50"
                  : "text-red-600 bg-red-50"
              )}
            >
              {trend.isPositive ? (
                <TrendingUpIcon className="w-3 h-3" />
              ) : (
                <TrendingDownIcon className="w-3 h-3" />
              )}
              <span>{Math.abs(trend.value)}%</span>
            </div>
          )}
        </div>

        {/* Subtitle - Figma Spacing */}
        {subtitle && (
          <p className="text-xs text-gray-500 font-medium">{subtitle}</p>
        )}
      </div>

      {/* Shimmer Animation on Hover - Figma Microanimations */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          transform: "translateX(-100%)",
          animation: "shimmer 1.5s ease-in-out",
        }}
      />

      <style jsx>
        {`
          @keyframes shimmer {
            0% {
              transform: translateX(-100%);
            }
            100% {
              transform: translateX(100%);
            }
          }
        `}
      </style>
    </div>
  );
}
