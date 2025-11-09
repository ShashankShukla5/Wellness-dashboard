import { Button } from "@/components/ui/button";
import {
  AlertTriangleIcon,
  TrendingUpIcon,
  LightbulbIcon,
  XIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface FrontDeskInsight {
  id: string;
  title: string;
  description: string;
  type: "alert" | "opportunity" | "recommendation";
  priority: "high" | "medium" | "low";
  impact: string;
  cta: {
    text: string;
    action: string;
  };
}

interface FrontDeskInsightCardProps {
  insight: FrontDeskInsight;
  onAction?: (action: string) => void;
  onDismiss?: (insightId: string) => void;
  className?: string;
}

const typeConfig = {
  alert: {
    icon: AlertTriangleIcon,
    iconColor: "text-slate-500",
  },
  opportunity: {
    icon: TrendingUpIcon,
    iconColor: "text-slate-500",
  },
  recommendation: {
    icon: LightbulbIcon,
    iconColor: "text-slate-500",
  },
};

export default function FrontDeskInsightCard({
  insight,
  onAction,
  onDismiss,
  className,
}: FrontDeskInsightCardProps) {
  const config = typeConfig[insight.type];
  const IconComponent = config.icon;

  const handleAction = () => {
    if (onAction) {
      onAction(insight.cta.action);
    }
  };

  const handleDismiss = () => {
    if (onDismiss) {
      onDismiss(insight.id);
    }
  };

  // Truncate description to 2 lines max
  const truncatedDescription =
    insight.description.length > 80
      ? insight.description.substring(0, 80) + "..."
      : insight.description;

  return (
    <div
      className={cn(
        "bg-white rounded-lg border border-slate-200/60 p-3 transition-all duration-200 hover:shadow-sm",
        "animate-in slide-in-from-bottom-4 fade-in duration-500",
        className
      )}
    >
      <div className="flex items-start space-x-2">
        {/* Icon */}
        <div className="flex-shrink-0 mt-0.5">
          <IconComponent className={cn("w-3.5 h-3.5", config.iconColor)} />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-1">
            <h4 className="font-medium text-xs text-slate-900 leading-tight truncate">
              {insight.title}
            </h4>

            {/* Dismiss button */}
            {onDismiss && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleDismiss}
                className="h-5 w-5 p-0 hover:bg-slate-100 -mt-0.5 -mr-1 flex-shrink-0"
              >
                <XIcon className="w-2.5 h-2.5 text-slate-400" />
              </Button>
            )}
          </div>

          <p
            className="text-xs text-slate-600 leading-snug mb-2"
            style={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {insight.description}
          </p>

          {insight.cta && (
            <Button
              onClick={handleAction}
              variant="outline"
              size="sm"
              className="h-6 px-2 text-xs font-medium bg-transparent hover:bg-slate-50 border-slate-300"
            >
              {insight.cta.text}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
