import { TrendingUpIcon, TrendingDownIcon } from "lucide-react";

interface FinanceMetric {
  value: number;
  change: number;
  period: string;
}

interface FinanceMetrics {
  pendingPayouts: FinanceMetric;
  paidThisMonth: FinanceMetric;
  totalThisMonth: FinanceMetric;
  lastMonth: FinanceMetric;
}

interface FinanceMetricsProps {
  metrics: FinanceMetrics;
  isLoading?: boolean;
}

export default function FinanceMetrics({
  metrics,
  isLoading = false,
}: FinanceMetricsProps) {
  if (isLoading) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg">
        <div className="flex divide-x divide-gray-200">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex-1 px-6 py-4 animate-pulse">
              <div className="h-3 bg-gray-200 rounded w-20 mb-2"></div>
              <div className="h-6 bg-gray-200 rounded w-16 mb-1"></div>
              <div className="h-3 bg-gray-200 rounded w-12"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const formatValue = (value: number) => `${value.toLocaleString()}`;

  const getChangeColor = (change: number) => {
    return change >= 0 ? "text-green-600" : "text-red-600";
  };

  const getChangeIcon = (change: number) => {
    return change >= 0 ? (
      <TrendingUpIcon className="w-3 h-3" />
    ) : (
      <TrendingDownIcon className="w-3 h-3" />
    );
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg">
      <div className="flex divide-x divide-gray-200">
        {/* Pending Payouts */}
        <div className="flex-1 px-6 py-4">
          <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
            PENDING PAYOUTS
          </div>
          <div className="flex items-baseline space-x-2">
            <div className="text-2xl font-bold text-gray-900">
              {formatValue(metrics.pendingPayouts.value)}
            </div>
            <div
              className={`text-sm font-medium flex items-center space-x-1 ${getChangeColor(metrics.pendingPayouts.change)}`}
            >
              {getChangeIcon(metrics.pendingPayouts.change)}
              <span>
                {metrics.pendingPayouts.change >= 0 ? "+" : ""}
                {metrics.pendingPayouts.change}%
              </span>
            </div>
          </div>
          <div className="text-xs text-gray-500 mt-1">
            {metrics.pendingPayouts.period}
          </div>
        </div>

        {/* Paid This Month */}
        <div className="flex-1 px-6 py-4">
          <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
            PAID THIS MONTH
          </div>
          <div className="flex items-baseline space-x-2">
            <div className="text-2xl font-bold text-gray-900">
              {formatValue(metrics.paidThisMonth.value)}
            </div>
            <div
              className={`text-sm font-medium flex items-center space-x-1 ${getChangeColor(metrics.paidThisMonth.change)}`}
            >
              {getChangeIcon(metrics.paidThisMonth.change)}
              <span>
                {metrics.paidThisMonth.change >= 0 ? "+" : ""}
                {metrics.paidThisMonth.change}%
              </span>
            </div>
          </div>
          <div className="text-xs text-gray-500 mt-1">
            {metrics.paidThisMonth.period}
          </div>
        </div>

        {/* Total This Month */}
        <div className="flex-1 px-6 py-4">
          <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
            TOTAL THIS MONTH
          </div>
          <div className="flex items-baseline space-x-2">
            <div className="text-2xl font-bold text-gray-900">
              {formatValue(metrics.totalThisMonth.value)}
            </div>
            <div
              className={`text-sm font-medium flex items-center space-x-1 ${getChangeColor(metrics.totalThisMonth.change)}`}
            >
              {getChangeIcon(metrics.totalThisMonth.change)}
              <span>
                {metrics.totalThisMonth.change >= 0 ? "+" : ""}
                {metrics.totalThisMonth.change}%
              </span>
            </div>
          </div>
          <div className="text-xs text-gray-500 mt-1">
            {metrics.totalThisMonth.period}
          </div>
        </div>

        {/* Last Month */}
        <div className="flex-1 px-6 py-4">
          <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
            LAST MONTH
          </div>
          <div className="flex items-baseline space-x-2">
            <div className="text-2xl font-bold text-gray-900">
              {formatValue(metrics.lastMonth.value)}
            </div>
            <div
              className={`text-sm font-medium flex items-center space-x-1 ${getChangeColor(metrics.lastMonth.change)}`}
            >
              {getChangeIcon(metrics.lastMonth.change)}
              <span>
                {metrics.lastMonth.change >= 0 ? "+" : ""}
                {metrics.lastMonth.change}%
              </span>
            </div>
          </div>
          <div className="text-xs text-gray-500 mt-1">
            {metrics.lastMonth.period}
          </div>
        </div>
      </div>
    </div>
  );
}
