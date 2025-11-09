import { useState } from "react";
import { Link } from "react-router-dom";
import InsightsNavigation from "@/ui/components/insights-navigation";
import ReportDetailView from "@/ui/components/report-detail-view";
import {
  insightsKPIs,
  highlightCharts,
} from "@/ui/data/insights-analytics-data";
import { Button } from "@/components/ui/button";
import { CalendarIcon, RefreshCwIcon, SettingsIcon } from "lucide-react";

export default function InsightsDashboard() {
  const [selectedChart, setSelectedChart] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState("1 Jan 2022–2 Aug 2025");
  const [compareRange, setCompareRange] = useState("1 Jun 2018–31 Dec 2021");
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
    <div className="min-h-screen bg-white">
      <InsightsNavigation />

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Header with Date Range and Actions */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-slate-900">Analytics</h1>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" className="h-8 px-3 text-xs">
                <CalendarIcon className="w-3 h-3 mr-1" />

                {dateRange}
              </Button>
              <span className="text-xs text-slate-500">Compare to:</span>
              <Button
                variant="outline"
                size="sm"
                className="h-8 px-3 text-xs text-slate-600"
              >
                {compareRange}
              </Button>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" className="h-8 px-3">
              <RefreshCwIcon className="w-3 h-3 mr-1" />
              Refresh
            </Button>
            <Button variant="outline" size="sm" className="h-8 px-3">
              <SettingsIcon className="w-3 h-3 mr-1" />
              Customize
            </Button>
          </div>
        </div>

        {/* KPI Cards Grid - Shopify Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {insightsKPIs.map((kpi, index) => (
            <div
              key={kpi.id}
              className="bg-white border border-slate-200 rounded-lg p-4 hover:shadow-sm transition-shadow cursor-pointer"
              onClick={() => handleViewData(`kpi_${kpi.id}`)}
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-slate-700">
                  {kpi.title}
                </h3>
                <div className="w-16 h-8">
                  {/* Mini sparkline placeholder */}
                  <svg className="w-full h-full" viewBox="0 0 64 32">
                    <path
                      d="M0,20 Q16,15 32,18 T64,12"
                      stroke="#8B5CF6"
                      strokeWidth="1.5"
                      fill="none"
                    />
                  </svg>
                </div>
              </div>
              <div className="flex items-baseline space-x-2">
                <span className="text-2xl font-bold text-slate-900">
                  {kpi.format === "currency" && "$"}
                  {kpi.value.toLocaleString()}
                  {kpi.format === "percentage" && "%"}
                </span>
                <span
                  className={`text-sm font-medium ${
                    kpi.isPositive ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {kpi.isPositive ? "↗" : "↘"} {kpi.change}%
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Main Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Large Revenue Chart */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-slate-200 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    Total sales over time
                  </h3>
                  <div className="flex items-baseline space-x-2 mt-1">
                    <span className="text-2xl font-bold text-slate-900">
                      $25,842.14
                    </span>
                    <span className="text-sm font-medium text-green-600">
                      ↗ 356%
                    </span>
                  </div>
                  <span className="text-xs text-slate-500">$6K</span>
                </div>
              </div>
              <div
                className="h-64 cursor-pointer"
                onClick={() => handleViewData("revenue_over_time")}
              >
                <svg className="w-full h-full" viewBox="0 0 400 200">
                  <defs>
                    <linearGradient
                      id="revenueGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.3" />

                      <stop
                        offset="100%"
                        stopColor="#8B5CF6"
                        stopOpacity="0.05"
                      />
                    </linearGradient>
                  </defs>
                  <path
                    d="M20,180 Q60,160 100,140 T180,120 Q220,100 260,90 T340,70 Q360,65 380,60"
                    stroke="#8B5CF6"
                    strokeWidth="2"
                    fill="none"
                  />

                  <path
                    d="M20,180 Q60,160 100,140 T180,120 Q220,100 260,90 T340,70 Q360,65 380,60 L380,200 L20,200 Z"
                    fill="url(#revenueGradient)"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Revenue Breakdown */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-slate-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                Total sales breakdown
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-600 font-medium">
                    Gross sales
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-semibold">$42,077.62</span>
                    <span className="text-xs text-green-600">↗ 501%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-600 font-medium">
                    Discounts
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-semibold">-$9,497.38</span>
                    <span className="text-xs text-green-600">↗ 1.8K%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-600 font-medium">
                    Returns
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-semibold">-$7,258.28</span>
                    <span className="text-xs text-green-600">↗ 767%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-600 font-medium">
                    Net sales
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-semibold">$25,321.96</span>
                    <span className="text-xs text-green-600">↗ 347%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">
                    Shipping charges
                  </span>
                  <span className="text-sm">$520.18</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Return fees</span>
                  <span className="text-sm">$0.00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Taxes</span>
                  <span className="text-sm">$0.00</span>
                </div>
                <hr className="my-2" />

                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-600 font-semibold">
                    Total sales
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-bold">$25,842.14</span>
                    <span className="text-xs text-green-600">↗ 356%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sales by Channel - Donut Chart */}
          <div
            className="bg-white border border-slate-200 rounded-lg p-6 cursor-pointer"
            onClick={() => handleViewData("sales_by_channel")}
          >
            <h3 className="text-lg font-semibold text-slate-900 mb-4">
              Total sales by sales channel
            </h3>
            <div className="flex items-center justify-center h-32 mb-4">
              <div className="relative">
                <svg className="w-24 h-24" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="35"
                    fill="none"
                    stroke="#8B5CF6"
                    strokeWidth="20"
                    strokeDasharray="175 25"
                    transform="rotate(-90 50 50)"
                  />

                  <circle
                    cx="50"
                    cy="50"
                    r="35"
                    fill="none"
                    stroke="#A78BFA"
                    strokeWidth="20"
                    strokeDasharray="25 175"
                    strokeDashoffset="-175"
                    transform="rotate(-90 50 50)"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-bold">$25.8K</span>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm">Online Store</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold">$25.8K</div>
                  <div className="text-xs text-green-600">↗ 356%</div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span className="text-sm">Draft Orders</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold">$5.14</div>
                  <div className="text-xs text-slate-500">—</div>
                </div>
              </div>
            </div>
          </div>

          {/* Average Order Value */}
          <div
            className="bg-white border border-slate-200 rounded-lg p-6 cursor-pointer"
            onClick={() => handleViewData("avg_order_value")}
          >
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Average order value over time
            </h3>
            <div className="flex items-baseline space-x-2 mb-4">
              <span className="text-2xl font-bold text-slate-900">$127.77</span>
              <span className="text-sm font-medium text-green-600">↗ 14%</span>
            </div>
            <div className="h-20">
              <svg className="w-full h-full" viewBox="0 0 200 60">
                <path
                  d="M10,50 Q50,40 90,35 T170,25"
                  stroke="#8B5CF6"
                  strokeWidth="2"
                  fill="none"
                />
              </svg>
            </div>
          </div>

          {/* Sales by Product */}
          <div
            className="bg-white border border-slate-200 rounded-lg p-6 cursor-pointer"
            onClick={() => handleViewData("sales_by_product")}
          >
            <h3 className="text-lg font-semibold text-slate-900 mb-4">
              Total sales by product
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-700">
                  Santorini Runner - Grey - Anthony Dawn - None
                </span>
                <div className="text-right">
                  <div className="text-sm font-semibold">$22,457.63</div>
                  <div className="text-xs text-green-600">↗ 259%</div>
                </div>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div
                  className="bg-blue-500 h-2 rounded-full"
                  style={{ width: "85%" }}
                ></div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-700 truncate">
                  Product 2
                </span>
                <div className="text-sm font-semibold">$6,250.00</div>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div
                  className="bg-blue-400 h-2 rounded-full"
                  style={{ width: "25%" }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
