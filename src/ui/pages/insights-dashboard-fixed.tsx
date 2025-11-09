import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { ChartContainer, ChartTooltip } from "@/components/ui/chart";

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
    // Map chart IDs to report IDs
    const chartToReportMap: { [key: string]: string } = {
      revenue_over_time: "revenue_analysis",
      sales_by_channel: "facility_utilization",
      avg_order_value: "member_engagement",
      sales_by_product: "service_performance",
      kpi_total_revenue: "revenue_analysis",
      kpi_returning_customer_rate: "member_engagement",
      kpi_bookings_fulfilled: "facility_utilization",
      kpi_avg_session_value: "service_performance",
    };

    const reportId = chartToReportMap[chartId] || "revenue_analysis";
    navigate(`/insights/reports/${reportId}`);
  };

  const handleBackToInsights = () => {
    setSelectedChart(null);
  };

  const handleViewReport = () => {
    // This will be handled by Link component
  };
  const handleViewAllReports = () => {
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
    <div className="min-h-screen bg-slate-50/50">
      <div className="px-6 py-6">
        {/* Header with Date Range and Actions */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-slate-900">Analytics</h1>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" className="h-8 px-3 text-xs">
                <CalendarIcon className="w-3 h-3 mr-1" />

                {dateRange}
              </Button>
              <span className="text-xs theme-text-primary">Compare to:</span>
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
            <Link to="/insights/reports">
              <Button variant="outline" size="sm" className="h-8 px-3">
                View All Reports
              </Button>
            </Link>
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {insightsKPIs.map((kpi, index) => (
            <div
              key={kpi.id}
              className="bg-white border border-slate-200 rounded-lg p-4 hover:shadow-sm transition-shadow cursor-pointer"
              onClick={() => handleViewData(`kpi_${kpi.id}`)}
            >
              <div className="flex items-center justify-between mb-3">
                <h3
                  className="text-sm text-slate-700"
                  style={{ fontWeight: 400 }}
                >
                  {kpi.title}
                </h3>
                <div className="w-20 h-10">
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
                <span
                  className="text-xl font-bold text-slate-900"
                  style={{ fontWeight: 700 }}
                >
                  {kpi.format === "currency" && "$"}
                  {kpi.value.toLocaleString()}
                  {kpi.format === "percentage" && "%"}
                </span>
                <span
                  className={`text-sm ${
                    kpi.isPositive ? "text-green-600" : "text-red-600"
                  }`}
                  style={{ fontWeight: 400 }}
                >
                  {kpi.isPositive ? "↗" : "↘"} {kpi.change}%
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Main Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Large Revenue Chart */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-slate-200 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3
                    className="text-lg text-slate-900"
                    style={{ fontWeight: 600 }}
                  >
                    Total sales over time
                  </h3>
                  <div className="flex items-baseline space-x-2 mt-1">
                    <span
                      className="text-2xl text-slate-900"
                      style={{ fontWeight: 700 }}
                    >
                      $25,842.14
                    </span>
                    <span
                      className="text-sm text-green-600"
                      style={{ fontWeight: 400 }}
                    >
                      ↗ 356%
                    </span>
                  </div>
                  <span
                    className="text-xs text-slate-500"
                    style={{ fontWeight: 400 }}
                  >
                    $6K
                  </span>
                </div>
              </div>
              <div
                className="h-64 cursor-pointer"
                onClick={() => handleViewData("revenue_over_time")}
              >
                <ChartContainer config={{}} className="aspect-[none] h-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={[
                        { month: "Jan", sales: 18500 },
                        { month: "Feb", sales: 19200 },
                        { month: "Mar", sales: 20800 },
                        { month: "Apr", sales: 21500 },
                        { month: "May", sales: 23200 },
                        { month: "Jun", sales: 24100 },
                        { month: "Jul", sales: 25842 },
                      ]}
                      margin={{ top: 20, right: 30, left: 20, bottom: 40 }}
                    >
                      <defs>
                        <linearGradient
                          id="revenueGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#8B5CF6"
                            stopOpacity={0.3}
                          />

                          <stop
                            offset="100%"
                            stopColor="#8B5CF6"
                            stopOpacity={0.05}
                          />
                        </linearGradient>
                      </defs>
                      <CartesianGrid
                        strokeDasharray="none"
                        stroke="#E5E7EB"
                        strokeOpacity={0.4}
                        horizontal={false}
                      />

                      <XAxis
                        dataKey="month"
                        stroke="#6B7280"
                        fontSize={11}
                        tickLine={false}
                        axisLine={false}
                        fontWeight={400}
                        tick={{ dy: 10 }}
                      />

                      <YAxis
                        stroke="#6B7280"
                        fontSize={11}
                        tickLine={false}
                        axisLine={false}
                        fontWeight={500}
                        tick={{ dx: -10 }}
                        tickFormatter={(value) =>
                          `${(value / 1000).toFixed(0)}k`
                        }
                      />

                      <ChartTooltip
                        content={({ active, payload, label }) => {
                          if (active && payload && payload.length) {
                            const value = payload[0].value;
                            return (
                              <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 animate-in fade-in-0 zoom-in-95 min-w-[160px]">
                                <p className="font-medium text-gray-900 mb-1 text-sm">
                                  {label} 2025
                                </p>
                                <p className="font-bold text-gray-900 text-sm mb-1">
                                  ${value?.toLocaleString()}
                                </p>
                                <p className="text-xs text-gray-500">
                                  Total Sales (USD)
                                </p>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />

                      <Area
                        type="monotone"
                        dataKey="sales"
                        stroke="#8B5CF6"
                        strokeWidth={3}
                        fill="url(#revenueGradient)"
                        dot={{
                          fill: "#8B5CF6",
                          strokeWidth: 2,
                          r: 4,
                          stroke: "#fff",
                        }}
                        activeDot={{
                          r: 8,
                          stroke: "#8B5CF6",
                          strokeWidth: 3,
                          fill: "#fff",
                          filter:
                            "drop-shadow(0 2px 4px rgba(139, 92, 246, 0.3))",
                        }}
                        className="transition-all duration-300"
                        style={{
                          filter:
                            "drop-shadow(0 2px 8px rgba(139, 92, 246, 0.15))",
                        }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>
            </div>
          </div>

          {/* Revenue Breakdown */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-slate-200 rounded-lg p-6 h-[400px] flex flex-col">
              <h3
                className="text-lg text-slate-900 mb-4"
                style={{ fontWeight: 600 }}
              >
                Total sales breakdown
              </h3>
              <div className="space-y-3 flex-1 overflow-y-auto">
                <div className="flex items-center justify-between">
                  <span
                    className="text-sm text-blue-600"
                    style={{ fontWeight: 400 }}
                  >
                    Gross sales
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm" style={{ fontWeight: 700 }}>
                      $42,077.62
                    </span>
                    <span
                      className="text-xs text-green-600"
                      style={{ fontWeight: 400 }}
                    >
                      ↗ 501%
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span
                    className="text-sm text-blue-600"
                    style={{ fontWeight: 400 }}
                  >
                    Discounts
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm" style={{ fontWeight: 700 }}>
                      -$9,497.38
                    </span>
                    <span
                      className="text-xs text-green-600"
                      style={{ fontWeight: 400 }}
                    >
                      ↗ 1.8K%
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span
                    className="text-sm text-blue-600"
                    style={{ fontWeight: 400 }}
                  >
                    Returns
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm" style={{ fontWeight: 700 }}>
                      -$7,258.28
                    </span>
                    <span
                      className="text-xs text-green-600"
                      style={{ fontWeight: 400 }}
                    >
                      ↗ 767%
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span
                    className="text-sm text-blue-600"
                    style={{ fontWeight: 400 }}
                  >
                    Net sales
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm" style={{ fontWeight: 700 }}>
                      $25,321.96
                    </span>
                    <span
                      className="text-xs text-green-600"
                      style={{ fontWeight: 400 }}
                    >
                      ↗ 347%
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span
                    className="text-sm text-slate-600"
                    style={{ fontWeight: 400 }}
                  >
                    Shipping charges
                  </span>
                  <span className="text-sm" style={{ fontWeight: 700 }}>
                    $520.18
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span
                    className="text-sm text-slate-600"
                    style={{ fontWeight: 400 }}
                  >
                    Return fees
                  </span>
                  <span className="text-sm" style={{ fontWeight: 700 }}>
                    $0.00
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span
                    className="text-sm text-slate-600"
                    style={{ fontWeight: 400 }}
                  >
                    Taxes
                  </span>
                  <span className="text-sm" style={{ fontWeight: 700 }}>
                    $0.00
                  </span>
                </div>
                <hr className="my-2" />

                <div className="flex items-center justify-between">
                  <span
                    className="text-sm text-blue-600"
                    style={{ fontWeight: 400 }}
                  >
                    Total sales
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm" style={{ fontWeight: 700 }}>
                      $25,842.14
                    </span>
                    <span
                      className="text-xs text-green-600"
                      style={{ fontWeight: 400 }}
                    >
                      ↗ 356%
                    </span>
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
            <h3
              className="text-lg text-slate-900 mb-4"
              style={{ fontWeight: 600 }}
            >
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
                  <span className="text-xs" style={{ fontWeight: 700 }}>
                    $25.8K
                  </span>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm" style={{ fontWeight: 400 }}>
                    Online Store
                  </span>
                </div>
                <div className="text-right">
                  <div className="text-sm" style={{ fontWeight: 700 }}>
                    $25.8K
                  </div>
                  <div
                    className="text-xs text-green-600"
                    style={{ fontWeight: 400 }}
                  >
                    ↗ 356%
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span className="text-sm" style={{ fontWeight: 400 }}>
                    Draft Orders
                  </span>
                </div>
                <div className="text-right">
                  <div className="text-sm" style={{ fontWeight: 700 }}>
                    $5.14
                  </div>
                  <div
                    className="text-xs text-slate-500"
                    style={{ fontWeight: 400 }}
                  >
                    —
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Average Order Value */}
          <div
            className="bg-white border border-slate-200 rounded-lg p-6 cursor-pointer"
            onClick={() => handleViewData("avg_order_value")}
          >
            <h3
              className="text-lg text-slate-900 mb-2"
              style={{ fontWeight: 600 }}
            >
              Average order value over time
            </h3>
            <div className="flex items-baseline space-x-2 mb-4">
              <span
                className="text-2xl text-slate-900"
                style={{ fontWeight: 700 }}
              >
                $127.77
              </span>
              <span
                className="text-sm text-green-600"
                style={{ fontWeight: 400 }}
              >
                ↗ 14%
              </span>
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
            <h3
              className="text-lg text-slate-900 mb-4"
              style={{ fontWeight: 600 }}
            >
              Total sales by product
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span
                  className="text-sm text-slate-700"
                  style={{ fontWeight: 400 }}
                >
                  Santorini Runner - Grey - Anthony Dawn - None
                </span>
                <div className="text-right">
                  <div className="text-sm" style={{ fontWeight: 700 }}>
                    $22,457.63
                  </div>
                  <div
                    className="text-xs text-green-600"
                    style={{ fontWeight: 400 }}
                  >
                    ↗ 259%
                  </div>
                </div>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div
                  className="bg-blue-500 h-2 rounded-full"
                  style={{ width: "85%" }}
                ></div>
              </div>
              <div className="flex items-center justify-between">
                <span
                  className="text-sm text-slate-700 truncate"
                  style={{ fontWeight: 400 }}
                >
                  Product 2
                </span>
                <div className="text-sm" style={{ fontWeight: 700 }}>
                  $6,250.00
                </div>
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
