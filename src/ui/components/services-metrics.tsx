import { useState } from "react";
import { TrendingUpIcon, TrendingDownIcon, HelpCircleIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: {
    value: number;
    isPositive: boolean;
  };
  tooltip?: string;
  isLoading?: boolean;
  delay?: number;
}

const MetricCard = ({
  title,
  value,
  change,
  tooltip,
  isLoading = false,
  delay = 0,
}: MetricCardProps) => {
  const [showTooltip, setShowTooltip] = useState(false);

  if (isLoading) {
    return (
      <div
        className="bg-white rounded-lg border border-slate-200/60 p-4 shadow-sm animate-pulse"
        style={{ animationDelay: `${delay}ms` }}
      >
        <div className="flex items-center justify-between mb-2">
          <div className="h-3 bg-slate-200 rounded w-20"></div>
          <div className="h-3 w-3 bg-slate-200 rounded-full"></div>
        </div>
        <div className="h-6 bg-slate-200 rounded w-12 mb-1"></div>
        <div className="h-2 bg-slate-200 rounded w-16"></div>
      </div>
    );
  }

  return (
    <div
      className="bg-white rounded-lg border border-slate-200/60 p-4 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 relative group"
      style={{
        animation: `slideUp 0.6s ease-out ${delay}ms both`,
      }}
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xs font-medium text-slate-600">{title}</h3>
        {tooltip && (
          <div className="relative">
            <HelpCircleIcon
              className="w-4 h-4 text-slate-400 hover:text-slate-600 cursor-help transition-colors"
              onMouseEnter={() => setShowTooltip(true)}
              onMouseLeave={() => setShowTooltip(false)}
            />

            {showTooltip && (
              <div className="absolute right-0 top-6 z-10 w-48 p-2 bg-slate-900 text-white text-xs rounded-lg shadow-lg animate-in fade-in-0 zoom-in-95 duration-200">
                {tooltip}
                <div className="absolute -top-1 right-2 w-2 h-2 bg-slate-900 rotate-45"></div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="text-xl font-bold text-slate-900 mb-1">
        {typeof value === "number" ? value.toLocaleString() : value}
      </div>

      {change && (
        <div
          className={`flex items-center text-xs font-medium ${
            change.isPositive ? "text-green-600" : "text-red-600"
          }`}
        >
          {change.isPositive ? (
            <TrendingUpIcon className="w-3 h-3 mr-1" />
          ) : (
            <TrendingDownIcon className="w-3 h-3 mr-1" />
          )}
          {change.isPositive ? "+" : ""}
          {change.value}% vs last period
        </div>
      )}

      <style jsx>
        {`
          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </div>
  );
};

interface ServicesMetricsProps {
  metrics: {
    totalServices: { value: number; change: number; isPositive: boolean };
    weeklyBookings: { value: number; change: number; isPositive: boolean };
    totalRevenue: { value: number; change: number; isPositive: boolean };
    avgUtilization: { value: number; change: number; isPositive: boolean };
  };
  isLoading?: boolean;
}

export default function ServicesMetrics({
  metrics,
  isLoading = false,
}: ServicesMetricsProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <MetricCard
        title="Total Services"
        value={metrics.totalServices.value}
        change={{
          value: metrics.totalServices.change,
          isPositive: metrics.totalServices.isPositive,
        }}
        tooltip="Total number of active services across all categories"
        isLoading={isLoading}
        delay={0}
      />

      <MetricCard
        title="Weekly Bookings"
        value={metrics.weeklyBookings.value}
        change={{
          value: metrics.weeklyBookings.change,
          isPositive: metrics.weeklyBookings.isPositive,
        }}
        tooltip="Total bookings for all services in the current week"
        isLoading={isLoading}
        delay={100}
      />

      <MetricCard
        title="Revenue"
        value={`$${(metrics.totalRevenue.value / 1000).toFixed(1)}K`}
        change={{
          value: metrics.totalRevenue.change,
          isPositive: metrics.totalRevenue.isPositive,
        }}
        tooltip="Total revenue generated from all services this month"
        isLoading={isLoading}
        delay={200}
      />

      <MetricCard
        title="Avg Utilization"
        value={`${metrics.avgUtilization.value}%`}
        change={{
          value: metrics.avgUtilization.change,
          isPositive: metrics.avgUtilization.isPositive,
        }}
        tooltip="Average utilization rate across all services and time slots"
        isLoading={isLoading}
        delay={300}
      />
    </div>
  );
}
