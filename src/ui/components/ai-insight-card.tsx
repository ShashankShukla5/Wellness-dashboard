import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  TrendingUpIcon,
  AlertTriangleIcon,
  LightbulbIcon,
  TargetIcon,
  ArrowRightIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface AIInsightCardProps {
  title: string;
  description: string;
  type: "opportunity" | "alert" | "trend" | "recommendation";
  priority: "high" | "medium" | "low";
  category: "members" | "revenue" | "utilization" | "services" | "retention";
  impact: string;
  cta: {
    text: string;
    action: string;
  };
  data?: {
    metric: string;
    value: number;
    change: number;
    period: string;
  };
  className?: string;
  onAction?: (action: string) => void;
}

export default function AIInsightCard({
  title,
  description,
  type,
  priority,
  category,
  impact,
  cta,
  data,
  className,
  onAction,
}: AIInsightCardProps) {
  const getCategoryColor = () => {
    switch (category) {
      case "members":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "revenue":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "utilization":
        return "bg-purple-50 text-purple-700 border-purple-200";
      case "services":
        return "bg-orange-50 text-orange-700 border-orange-200";
      case "retention":
        return "bg-red-50 text-red-700 border-red-200";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200";
    }
  };

  const handleAction = () => {
    if (onAction) {
      onAction(cta.action);
    }
  };

  return (
    <div
      className={cn(
        "bg-white rounded-lg border border-gray-200 p-6 transition-all duration-200 group cursor-pointer h-full flex flex-col",
        "hover:bg-gray-50 hover:border-gray-300",
        className
      )}
    >
      {/* Header with Category Badge */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <span
              className={cn(
                "text-xs px-2.5 py-1 rounded-full border font-medium uppercase tracking-wide",
                getCategoryColor()
              )}
            >
              {category}
            </span>
          </div>
          <h3 className="font-semibold text-gray-900 text-base leading-tight mb-2">
            {title}
          </h3>
        </div>

        <Button
          size="sm"
          onClick={handleAction}
          className="opacity-0 group-hover:opacity-100 transition-all duration-200 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-medium text-sm px-3 py-1.5 h-auto"
        >
          {cta.text}
          <ArrowRightIcon className="w-3 h-3 ml-1" />
        </Button>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-600 mb-4 leading-relaxed flex-1">
        {description}
      </p>

      {/* Key Stat Block */}
      {data && (
        <div className="bg-gray-50 rounded-lg p-4 mb-4 border border-gray-100">
          <div className="text-center">
            <div className="text-xs text-gray-500 uppercase tracking-wide font-medium mb-1">
              {data.metric}
            </div>
            <div className="flex items-center justify-center space-x-2">
              <div className="text-xl font-bold text-gray-900">
                {data.value.toLocaleString()}
              </div>
              <div
                className={cn(
                  "text-sm font-medium px-2 py-0.5 rounded-full",
                  data.change > 0
                    ? "text-green-700 bg-green-50"
                    : "text-red-700 bg-red-50"
                )}
              >
                {data.change > 0 ? "+" : ""}
                {data.change}%
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Impact - Secondary Info Block */}
      <div className="text-sm text-gray-600 bg-gray-50 rounded-lg px-3 py-2 border border-gray-100">
        {impact}
      </div>
    </div>
  );
}
