import { useState } from "react";
import { Link } from "react-router-dom";
import InsightsNavigation from "@/ui/components/insights-navigation";
import InsightsKPICard from "@/ui/components/insights-kpi-card";
import InsightsChartTile from "@/ui/components/insights-chart-tile";
import ReportDetailView from "@/ui/components/report-detail-view";
import {
  insightsKPIs,
  highlightCharts,
} from "@/ui/data/insights-analytics-data";

export default function InsightsDashboard() {
  const [selectedChart, setSelectedChart] = useState<string | null>(null);
  // Removed navigate - using Link components instead

  const handleViewData = (chartId: string) => {
    setSelectedChart(chartId);
  };

  const handleBackToInsights = () => {
    setSelectedChart(null);
  };

  const handleViewReport = () => {
    // This will be handled by Link component
  };
  const handleConfigure = () => {
    console.log("Configure chart");
  };

  if (selectedChart) {
    const chart = highlightCharts.find((c) => c.id === selectedChart);
    return (
      <ReportDetailView
        reportId={selectedChart}
        title={chart?.title || "Chart Detail"}
        onBack={handleBackToInsights}
        onViewReport={handleViewReport}
        onConfigure={handleConfigure}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <InsightsNavigation />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-2xl font-bold text-slate-900">
              Business Analytics
            </h1>
            <div className="text-sm text-slate-600">
              Last updated:{" "}
              {new Date().toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </div>
          </div>
          <p className="text-slate-600">
            Comprehensive insights into your wellness center's performance and
            growth opportunities
          </p>
        </div>

        {/* KPI Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {insightsKPIs.map((kpi, index) => (
            <div
              key={kpi.id}
              style={{
                animationDelay: `${index * 100}ms`,
                animation: "slideUp 0.6s ease-out forwards",
              }}
            >
              <InsightsKPICard
                title={kpi.title}
                value={kpi.value}
                change={kpi.change}
                isPositive={kpi.isPositive}
                period={kpi.period}
                sparklineData={kpi.sparklineData}
                format={kpi.format}
              />
            </div>
          ))}
        </div>

        {/* Highlight Visualizations Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-slate-900">
              Key Performance Insights
            </h2>
            <div className="text-sm text-slate-600">
              Click any chart to view detailed data and configure settings
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {highlightCharts.map((chart, index) => (
              <div
                key={chart.id}
                style={{
                  animationDelay: `${(index + 4) * 150}ms`,
                  animation: "slideUp 0.6s ease-out forwards",
                }}
              >
                <InsightsChartTile chart={chart} onViewData={handleViewData} />
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl border border-slate-200/60 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">
            Quick Actions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              to="/insights/reports"
              className="block p-4 text-left border border-slate-200 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-all duration-200"
            >
              <div className="text-sm font-medium text-slate-900 mb-1">
                View All Reports
              </div>
              <div className="text-xs text-slate-600">
                Access detailed reports with custom filters
              </div>
            </Link>

            <Link
              to="/insights/ai-insights"
              className="block p-4 text-left border border-slate-200 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-all duration-200"
            >
              <div className="text-sm font-medium text-slate-900 mb-1">
                AI Insights
              </div>
              <div className="text-xs text-slate-600">
                View AI-generated recommendations
              </div>
            </Link>

            <button
              onClick={() => console.log("Export dashboard")}
              className="p-4 text-left border border-slate-200 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-all duration-200"
            >
              <div className="text-sm font-medium text-slate-900 mb-1">
                Export Dashboard
              </div>
              <div className="text-xs text-slate-600">
                Download insights as PDF or Excel
              </div>
            </button>
          </div>
        </div>
      </div>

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
