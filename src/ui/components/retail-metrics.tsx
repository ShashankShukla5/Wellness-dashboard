import { useState } from "react";
import { TrendingUpIcon, TrendingDownIcon, InfoIcon } from "lucide-react";

interface MetricData {
  value: number | string;
  change: number;
  isPositive: boolean;
}

interface RetailMetricsProps {
  metrics: {
    totalProducts: MetricData;
    weeklySales: MetricData;
    totalRevenue: MetricData;
    avgMargin: MetricData;
  };
  isLoading?: boolean;
}

interface MetricCardProps {
  title: string;
  value: string | number;
  change: number;
  isPositive: boolean;
  isLoading?: boolean;
  delay?: number;
  tooltip?: string;
}

const MetricCard = ({
  title,
  value,
  change,
  isPositive,
  isLoading = false,
  delay = 0,
  tooltip,
}: MetricCardProps) => {
  const [showTooltip, setShowTooltip] = useState(false);

  if (isLoading) {
    return (
      <div
        className="bg-white rounded-xl border border-slate-200/60 p-6 animate-pulse"
        style={{ animationDelay: `${delay}ms` }}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="h-4 bg-slate-200 rounded w-24"></div>
          <div className="h-4 w-4 bg-slate-200 rounded"></div>
        </div>
        <div className="h-8 bg-slate-200 rounded w-20 mb-2"></div>
        <div className="h-3 bg-slate-200 rounded w-16"></div>
      </div>
    );
  }

  return (
    <div
      className="bg-white rounded-xl border border-slate-200/60 p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group relative"
      style={{
        animation: `slideInUp 0.6s ease-out ${delay}ms both`,
      }}
    >
      {/* Shimmer effect */}
      <div className="absolute inset-0 -top-px overflow-hidden rounded-xl">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
      </div>

      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-slate-600">{title}</h3>
        <div className="relative">
          <InfoIcon
            className="w-4 h-4 text-slate-400 hover:text-slate-600 cursor-help transition-colors"
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
          />

          {tooltip && showTooltip && (
            <div
              className="absolute right-0 top-6 bg-slate-900 text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap z-10 opacity-0 animate-in fade-in-0 slide-in-from-top-1 duration-200"
              style={{ animation: "fadeIn 0.2s ease-out forwards" }}
            >
              {tooltip}
              <div className="absolute -top-1 right-3 w-2 h-2 bg-slate-900 rotate-45"></div>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <div className="text-2xl font-bold text-slate-900 mb-1">
            {typeof value === "number" && value > 1000
              ? value.toLocaleString()
              : value}
          </div>
          <div
            className={`flex items-center text-sm font-medium ${
              isPositive ? "text-green-600" : "text-red-600"
            }`}
          >
            {isPositive ? (
              <TrendingUpIcon className="w-3 h-3 mr-1" />
            ) : (
              <TrendingDownIcon className="w-3 h-3 mr-1" />
            )}
            {isPositive ? "+" : ""}
            {change}% vs last period
          </div>
        </div>
      </div>
    </div>
  );
};

export default function RetailMetrics({
  metrics,
  isLoading = false,
}: RetailMetricsProps) {
  const metricCards = [
    {
      title: "Total Products",
      value: metrics.totalProducts.value,
      change: metrics.totalProducts.change,
      isPositive: metrics.totalProducts.isPositive,
      tooltip: "Total number of active products in inventory",
    },
    {
      title: "Weekly Sales",
      value: metrics.weeklySales.value,
      change: metrics.weeklySales.change,
      isPositive: metrics.weeklySales.isPositive,
      tooltip: "Number of units sold this week",
    },
    {
      title: "Revenue",
      value: `$${(metrics.totalRevenue.value as number).toLocaleString()}`,
      change: metrics.totalRevenue.change,
      isPositive: metrics.totalRevenue.isPositive,
      tooltip: "Total revenue from retail sales this month",
    },
    {
      title: "Avg Margin",
      value: `${metrics.avgMargin.value}%`,
      change: metrics.avgMargin.change,
      isPositive: metrics.avgMargin.isPositive,
      tooltip: "Average profit margin across all products",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metricCards.map((metric, index) => (
        <MetricCard
          key={metric.title}
          title={metric.title}
          value={metric.value}
          change={metric.change}
          isPositive={metric.isPositive}
          isLoading={isLoading}
          delay={index * 100}
          tooltip={metric.tooltip}
        />
      ))}

      <style jsx>
        {`
          @keyframes slideInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }
        `}
      </style>
    </div>
  );
}
