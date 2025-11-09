import React, { useState } from "react";
import {
  TrendingUpIcon,
  TrendingDownIcon,
  AlertTriangleIcon,
  PackageIcon,
} from "lucide-react";

interface MetricData {
  value: number | string;
  change: number;
  isPositive: boolean;
}

interface InventoryMetrics {
  totalValue: MetricData;
  activeAlerts: MetricData;
  avgWaste: MetricData;
  totalItems: MetricData;
}

interface InventoryMetricsProps {
  metrics: InventoryMetrics;
  isLoading?: boolean;
}

const MetricCard: React.FC<{
  title: string;
  value: string | number;
  change: number;
  isPositive: boolean;
  icon: React.ReactNode;
  delay: number;
  isLoading?: boolean;
}> = ({ title, value, change, isPositive, icon, delay, isLoading }) => {
  const [showTooltip, setShowTooltip] = useState(false);

  if (isLoading) {
    return (
      <div
        className="bg-white rounded-xl border border-slate-200/60 p-6 shadow-sm backdrop-blur-sm animate-pulse"
        style={{ animationDelay: `${delay}ms` }}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="w-8 h-8 bg-slate-200 rounded-lg"></div>
          <div className="w-4 h-4 bg-slate-200 rounded"></div>
        </div>
        <div className="space-y-2">
          <div className="h-8 bg-slate-200 rounded w-24"></div>
          <div className="h-4 bg-slate-200 rounded w-16"></div>
          <div className="h-3 bg-slate-200 rounded w-20"></div>
        </div>
        {/* Shimmer overlay */}
        <div className="absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
      </div>
    );
  }

  return (
    <div
      className="bg-white rounded-xl border border-slate-200/60 p-6 shadow-sm backdrop-blur-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative group"
      style={{
        animation: `slideUp 0.6s ease-out ${delay}ms both`,
      }}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="w-10 h-10 bg-gradient-to-br from-indigo-100 to-indigo-50 rounded-lg flex items-center justify-center text-indigo-600">
          {icon}
        </div>
        {isPositive ? (
          <TrendingUpIcon className="w-4 h-4 text-green-500" />
        ) : (
          <TrendingDownIcon className="w-4 h-4 text-red-500" />
        )}
      </div>

      <div className="space-y-1">
        <h3 className="text-sm font-medium text-slate-600">{title}</h3>
        <div className="text-2xl font-bold text-slate-900">{value}</div>
        <div
          className={`text-sm font-medium ${isPositive ? "text-green-600" : "text-red-600"}`}
        >
          {isPositive ? "+" : ""}
          {change}% vs last month
        </div>
      </div>

      {/* Tooltip */}
      {showTooltip && (
        <div
          className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white text-xs px-3 py-2 rounded-lg shadow-lg z-10 whitespace-nowrap animate-in fade-in-0 zoom-in-95 duration-200"
          style={{ animation: "fadeIn 0.2s ease-out" }}
        >
          {title} trend analysis
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-900"></div>
        </div>
      )}
    </div>
  );
};

const InventoryMetrics: React.FC<InventoryMetricsProps> = ({
  metrics,
  isLoading = false,
}) => {
  const formatValue = (value: number | string, type: string) => {
    if (typeof value === "string") return value;

    switch (type) {
      case "currency":
        return `$${value.toLocaleString()}`;
      case "percentage":
        return `${value}%`;
      default:
        return value.toLocaleString();
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <MetricCard
        title="Total Value"
        value={formatValue(metrics.totalValue.value, "currency")}
        change={metrics.totalValue.change}
        isPositive={metrics.totalValue.isPositive}
        icon={<PackageIcon className="w-5 h-5" />}
        delay={0}
        isLoading={isLoading}
      />

      <MetricCard
        title="Active Alerts"
        value={formatValue(metrics.activeAlerts.value, "number")}
        change={metrics.activeAlerts.change}
        isPositive={metrics.activeAlerts.isPositive}
        icon={<AlertTriangleIcon className="w-5 h-5" />}
        delay={100}
        isLoading={isLoading}
      />

      <MetricCard
        title="Avg Waste"
        value={formatValue(metrics.avgWaste.value, "percentage")}
        change={metrics.avgWaste.change}
        isPositive={metrics.avgWaste.isPositive}
        icon={<TrendingDownIcon className="w-5 h-5" />}
        delay={200}
        isLoading={isLoading}
      />

      <MetricCard
        title="Total Items"
        value={formatValue(metrics.totalItems.value, "number")}
        change={metrics.totalItems.change}
        isPositive={metrics.totalItems.isPositive}
        icon={<PackageIcon className="w-5 h-5" />}
        delay={300}
        isLoading={isLoading}
      />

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

          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: scale(0.95);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }

          @keyframes shimmer {
            0% {
              transform: translateX(-100%) skewX(-12deg);
            }
            100% {
              transform: translateX(200%) skewX(-12deg);
            }
          }

          .animate-shimmer {
            animation: shimmer 2s infinite;
          }
        `}
      </style>
    </div>
  );
};

export default InventoryMetrics;
