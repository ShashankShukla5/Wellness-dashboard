import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  EyeIcon,
  BookmarkIcon,
  ShareIcon,
  DownloadIcon,
  MoreHorizontalIcon,
  TrendingUpIcon,
  AlertTriangleIcon,
  LightbulbIcon,
  TargetIcon,
} from "lucide-react";
import {
  insightStatusConfig,
  getImpactColor,
} from "@/ui/data/insights-analytics-data";

interface AIInsight {
  id: string;
  title: string;
  summary: string;
  impact: string;
  impactScore: number;
  category: string;
  dateGenerated: string;
  status: string;
  data: any;
  recommendations: string[];
}

interface AIInsightsListProps {
  insights: AIInsight[];
  onViewDetail: (insightId: string) => void;
  onSave: (insightId: string) => void;
  onShare: (insightId: string) => void;
  onExport: (insightId: string) => void;
  className?: string;
}

const getCategoryIcon = (category: string) => {
  switch (category.toLowerCase()) {
    case "operations":
      return <TargetIcon className="w-4 h-4" />;

    case "retention":
      return <AlertTriangleIcon className="w-4 h-4" />;

    case "growth":
      return <TrendingUpIcon className="w-4 h-4" />;

    case "capacity":
      return <LightbulbIcon className="w-4 h-4" />;

    default:
      return <LightbulbIcon className="w-4 h-4" />;
  }
};

const getCategoryColor = (category: string) => {
  switch (category.toLowerCase()) {
    case "operations":
      return "bg-blue-100 text-blue-800 border-blue-200";
    case "retention":
      return "bg-red-100 text-red-800 border-red-200";
    case "growth":
      return "bg-green-100 text-green-800 border-green-200";
    case "capacity":
      return "bg-yellow-100 text-yellow-800 border-yellow-200";
    default:
      return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

export default function AIInsightsList({
  insights,
  onViewDetail,
  onSave,
  onShare,
  onExport,
  className = "",
}: AIInsightsListProps) {
  const [savedInsights, setSavedInsights] = useState<Set<string>>(new Set());

  const handleSave = (insightId: string) => {
    const newSaved = new Set(savedInsights);
    if (newSaved.has(insightId)) {
      newSaved.delete(insightId);
    } else {
      newSaved.add(insightId);
    }
    setSavedInsights(newSaved);
    onSave(insightId);
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {insights.map((insight, index) => (
        <div
          key={insight.id}
          className="bg-white rounded-xl border border-slate-200/60 p-6 hover:shadow-md transition-all duration-200"
          style={{
            animationDelay: `${index * 100}ms`,
            animation: "slideUp 0.5s ease-out forwards",
          }}
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <div
                  className={`p-2 rounded-lg ${getCategoryColor(insight.category)}`}
                >
                  {getCategoryIcon(insight.category)}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    {insight.title}
                  </h3>
                  <div className="flex items-center space-x-2 mt-1">
                    <Badge
                      className={
                        insightStatusConfig[insight.status]?.color ||
                        "bg-gray-100 text-gray-800"
                      }
                      variant="outline"
                    >
                      {insightStatusConfig[insight.status]?.label ||
                        insight.status}
                    </Badge>
                    <Badge
                      className={getCategoryColor(insight.category)}
                      variant="outline"
                    >
                      {insight.category}
                    </Badge>
                    <div
                      className={`text-sm font-medium ${getImpactColor(insight.impactScore)}`}
                    >
                      Impact: {insight.impactScore}/10
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-slate-600 mb-3 leading-relaxed">
                {insight.summary}
              </p>

              <div className="text-sm text-slate-500">
                Generated on{" "}
                {new Date(insight.dateGenerated).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-2 ml-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onViewDetail(insight.id)}
                className="h-9"
              >
                <EyeIcon className="w-4 h-4 mr-2" />
                View Detail
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => handleSave(insight.id)}
                className={`h-9 ${
                  savedInsights.has(insight.id)
                    ? "bg-indigo-50 border-indigo-200 text-indigo-700"
                    : ""
                }`}
              >
                <BookmarkIcon
                  className={`w-4 h-4 ${
                    savedInsights.has(insight.id) ? "fill-current" : ""
                  }`}
                />
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="h-9 w-9 p-0">
                    <MoreHorizontalIcon className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => onShare(insight.id)}>
                    <ShareIcon className="w-4 h-4 mr-2" />
                    Share
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onExport(insight.id)}>
                    <DownloadIcon className="w-4 h-4 mr-2" />
                    Export
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Recommendations Preview */}
          {insight.recommendations && insight.recommendations.length > 0 && (
            <div className="bg-slate-50 rounded-lg p-4 mt-4">
              <h4 className="text-sm font-medium text-slate-900 mb-2">
                Key Recommendations:
              </h4>
              <ul className="text-sm text-slate-600 space-y-1">
                {insight.recommendations.slice(0, 2).map((rec, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-indigo-600 mr-2">•</span>
                    {rec}
                  </li>
                ))}
                {insight.recommendations.length > 2 && (
                  <li className="text-indigo-600 text-xs font-medium">
                    +{insight.recommendations.length - 2} more recommendations
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>
      ))}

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
}
