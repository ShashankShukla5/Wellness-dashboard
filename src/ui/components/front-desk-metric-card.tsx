import { cn } from "@/lib/utils";

interface Trend {
  value: number;
  isPositive: boolean;
}

interface FrontDeskMetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: Trend;
  className?: string;
  delay?: number;
}

export default function FrontDeskMetricCard({
  title,
  value,
  subtitle,
  trend,
  className,
  delay = 0,
}: FrontDeskMetricCardProps) {
  return (
    <div
      className={cn(
        "bg-white rounded-2xl border border-slate-200/60 p-6 shadow-sm backdrop-blur-sm",
        "transform transition-all duration-700 ease-out",
        "hover:shadow-md hover:-translate-y-1",
        "animate-in slide-in-from-bottom-4 fade-in",
        className
      )}
      style={{
        animationDelay: `${delay}ms`,
        animationDuration: "600ms",
        animationFillMode: "both",
      }}
    >
      <div className="space-y-3">
        <div className="text-sm font-medium text-slate-600 tracking-wide">
          {title}
        </div>

        <div className="flex items-end justify-between">
          <div className="text-3xl font-bold text-slate-900 tracking-tight">
            {value}
          </div>

          {trend && (
            <div
              className={cn(
                "flex items-center text-sm font-medium px-2 py-1 rounded-full",
                trend.isPositive
                  ? "text-emerald-700 bg-emerald-50"
                  : "text-slate-600 bg-slate-50"
              )}
            >
              <div
                className={cn(
                  "w-1.5 h-1.5 rounded-full mr-1.5",
                  trend.isPositive ? "bg-emerald-500" : "bg-slate-400"
                )}
              />
              {trend.isPositive ? "+" : ""}
              {trend.value}%
            </div>
          )}
        </div>

        {subtitle && (
          <div className="text-sm text-slate-500 font-medium">{subtitle}</div>
        )}
      </div>
    </div>
  );
}
