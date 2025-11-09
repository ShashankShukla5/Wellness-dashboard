import { TrendingUpIcon, TrendingDownIcon } from "lucide-react";
import { LineChart, Line, ResponsiveContainer } from "recharts";

interface InsightsKPICardProps {
  title: string;
  value: number;
  change: number;
  isPositive: boolean;
  period: string;
  sparklineData: number[];
  format: "currency" | "percentage" | "number";
  className?: string;
}

export default function InsightsKPICard({
  title,
  value,
  change,
  isPositive,
  period,
  sparklineData,
  format,
  className = "",
}: InsightsKPICardProps) {
  const formatValue = (val: number) => {
    switch (format) {
      case "currency":
        return `$${val.toLocaleString()}`;
      case "percentage":
        return `${val}%`;
      default:
        return val.toLocaleString();
    }
  };

  const sparklineChartData = sparklineData.map((value, index) => ({
    index,
    value,
  }));

  return (
    <div
      className={`bg-white rounded-xl border border-slate-200/60 p-6 hover:shadow-md transition-all duration-200 ${className}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-sm font-medium text-slate-600 mb-2">{title}</h3>
          <div className="text-2xl font-bold text-slate-900 mb-1">
            {formatValue(value)}
          </div>
          <div className="flex items-center space-x-1">
            {isPositive ? (
              <TrendingUpIcon className="w-3 h-3 text-green-600" />
            ) : (
              <TrendingDownIcon className="w-3 h-3 text-red-600" />
            )}
            <span
              className={`text-sm font-medium ${
                isPositive ? "text-green-600" : "text-red-600"
              }`}
            >
              {isPositive ? "+" : ""}
              {change}%
            </span>
            <span className="text-sm text-slate-500">{period}</span>
          </div>
        </div>

        {/* Sparkline Chart */}
        <div className="w-20 h-12 ml-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sparklineChartData}>
              <Line
                type="monotone"
                dataKey="value"
                stroke="#8B5CF6"
                strokeWidth={2}
                dot={false}
                activeDot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
