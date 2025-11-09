import { useState } from "react";
import { Link } from "react-router-dom";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import { ChartContainer, ChartTooltip } from "@/components/ui/chart";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ExternalLinkIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface ChartData {
  [key: string]: any;
}

interface SubStat {
  label: string;
  value: string | number;
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

interface DashboardChartProps {
  title: string;
  data: ChartData[];
  tabs: {
    id: string;
    label: string;
    metrics: {
      key: string;
      label: string;
      color: string;
    }[];
    subStats?: SubStat[];
  }[];
  timeframes: {
    value: string;
    label: string;
  }[];
  defaultTab?: string;
  defaultTimeframe?: string;
  className?: string;
  chartType?: "line" | "bar";
  revenueData?: ChartData[];
  utilizationData?: ChartData[];
  yesterdayHourlyData?: {
    members: ChartData[];
    revenue: ChartData[];
    utilization: ChartData[];
  };
  weeklyData?: {
    members: ChartData[];
    revenue: ChartData[];
    utilization: ChartData[];
  };
  monthlyWeeklyData?: {
    members: ChartData[];
    revenue: ChartData[];
    utilization: ChartData[];
  };
  quarterlyData?: {
    members: ChartData[];
    revenue: ChartData[];
    utilization: ChartData[];
  };
  yearlyData?: {
    members: ChartData[];
    revenue: ChartData[];
    utilization: ChartData[];
  };
}

export default function DashboardChart({
  title,
  data,
  tabs,
  timeframes,
  defaultTab = tabs[0]?.id,
  defaultTimeframe = timeframes[0]?.value,
  className,
  chartType = "line",
  revenueData,
  utilizationData,
  yesterdayHourlyData,
  weeklyData,
  monthlyWeeklyData,
  quarterlyData,
  yearlyData,
}: DashboardChartProps) {
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [selectedTimeframe, setSelectedTimeframe] = useState(defaultTimeframe);
  const [isLoading, setIsLoading] = useState(false);

  const currentTab = tabs.find((tab) => tab.id === activeTab);

  const handleTimeframeChange = (value: string) => {
    setIsLoading(true);
    setSelectedTimeframe(value);

    // Simulate loading delay for smooth transition
    setTimeout(() => {
      setIsLoading(false);
    }, 300);
  };

  const handleTabChange = (value: string) => {
    setIsLoading(true);
    setActiveTab(value);

    setTimeout(() => {
      setIsLoading(false);
    }, 200);
  };

  const formatTooltipValue = (value: any, name: string) => {
    if (typeof value === "number") {
      if (
        name.toLowerCase().includes("revenue") ||
        name.toLowerCase().includes("value")
      ) {
        return `${value.toLocaleString()}`;
      } else if (
        name.toLowerCase().includes("rate") ||
        name.toLowerCase().includes("%") ||
        name.toLowerCase().includes("utilization")
      ) {
        return `${value}%`;
      }
      return value.toLocaleString();
    }
    return value;
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const entry = payload[0];
      let formattedDate = label;

      // Format date based on timeframe
      if (selectedTimeframe === "yesterday") {
        formattedDate = `Today, ${label}`;
      } else if (selectedTimeframe === "7days") {
        formattedDate = `${label}, Jan 2024`;
      } else if (selectedTimeframe === "30days") {
        formattedDate = `${label} of Jan 2024`;
      } else if (
        selectedTimeframe === "quarter" ||
        selectedTimeframe === "year"
      ) {
        formattedDate = `${label} 2024`;
      } else if (
        activeTab === "utilization" &&
        selectedTimeframe === "30days"
      ) {
        formattedDate = new Date(label).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        });
      }

      const value = entry.value;
      const formattedValue =
        activeTab === "members"
          ? `${value.toLocaleString()} members`
          : activeTab === "revenue"
            ? `${value.toLocaleString()}`
            : `${value}% utilisation`;

      // Get unit label for context
      const unitLabel =
        activeTab === "members"
          ? "Total Members"
          : activeTab === "revenue"
            ? "Revenue (USD)"
            : "Capacity Utilisation (%)";

      return (
        <div className="theme-surface-card theme-border border rounded-lg theme-shadow-lg p-3 animate-in fade-in-0 zoom-in-95 min-w-[160px]">
          <p className="font-medium theme-text-primary mb-1 text-sm">
            {formattedDate}
          </p>
          <p className="font-bold theme-text-primary text-sm mb-1 tabular-nums">
            {formattedValue}
          </p>
          <p className="text-xs theme-text-muted">{unitLabel}</p>
        </div>
      );
    }
    return null;
  };

  const getChartData = () => {
    // Get data based on selected timeframe and active tab
    const getDataForTimeframe = () => {
      switch (selectedTimeframe) {
        case "yesterday":
          return yesterdayHourlyData;
        case "7days":
          return weeklyData;
        case "30days":
          return monthlyWeeklyData;
        case "quarter":
          return quarterlyData;
        case "year":
          return yearlyData;
        default:
          return null;
      }
    };

    const timeframeData = getDataForTimeframe();

    if (timeframeData) {
      switch (activeTab) {
        case "revenue":
          return timeframeData.revenue;
        case "utilization":
          return timeframeData.utilization;
        case "members":
        default:
          return timeframeData.members;
      }
    }

    // Fallback to original data structure
    switch (activeTab) {
      case "revenue":
        return revenueData || data;
      case "utilization":
        return utilizationData || data;
      default:
        return data;
    }
  };

  const getYAxisDomain = (chartData: ChartData[], dataKey: string) => {
    if (!chartData || chartData.length === 0) return [0, "auto"];

    const values = chartData
      .map((item) => item[dataKey])
      .filter((val) => typeof val === "number");
    if (values.length === 0) return [0, "auto"];

    const minValue = Math.min(...values);
    const maxValue = Math.max(...values);
    const range = maxValue - minValue;

    // Calculate appropriate domain based on metric type and timeframe
    if (activeTab === "utilization") {
      // For utilization, always show 0-100% range for context
      return [0, 100];
    }

    if (activeTab === "members") {
      // For members, adjust based on timeframe
      switch (selectedTimeframe) {
        case "yesterday":
          // For daily hourly data, show tight range around actual values
          const membersPadding = Math.max(range * 0.1, 5);
          return [
            Math.max(0, minValue - membersPadding),
            maxValue + membersPadding,
          ];

        case "7days":
          // For weekly data, show range that emphasizes daily changes
          const weeklyPadding = Math.max(range * 0.15, 10);
          return [
            Math.max(0, minValue - weeklyPadding),
            maxValue + weeklyPadding,
          ];

        case "30days":
          // For monthly data, show range that emphasizes weekly changes
          const monthlyPadding = Math.max(range * 0.2, 20);
          return [
            Math.max(0, minValue - monthlyPadding),
            maxValue + monthlyPadding,
          ];

        case "quarter":
        case "year":
          // For longer periods, show broader context
          const yearlyPadding = Math.max(range * 0.25, 50);
          return [
            Math.max(0, minValue - yearlyPadding),
            maxValue + yearlyPadding,
          ];

        default:
          return [0, "auto"];
      }
    }

    if (activeTab === "revenue") {
      // For revenue, adjust based on timeframe to show meaningful scale
      switch (selectedTimeframe) {
        case "yesterday":
          // For daily hourly revenue, show tight range around incremental changes
          const dailyRevenuePadding = Math.max(range * 0.1, 100);
          return [
            Math.max(0, minValue - dailyRevenuePadding),
            maxValue + dailyRevenuePadding,
          ];

        case "7days":
          // For weekly revenue, show range that emphasizes daily revenue changes
          const weeklyRevenuePadding = Math.max(range * 0.15, 500);
          return [
            Math.max(0, minValue - weeklyRevenuePadding),
            maxValue + weeklyRevenuePadding,
          ];

        case "30days":
          // For monthly revenue, show range that emphasizes weekly revenue changes
          const monthlyRevenuePadding = Math.max(range * 0.2, 1000);
          return [
            Math.max(0, minValue - monthlyRevenuePadding),
            maxValue + monthlyRevenuePadding,
          ];

        case "quarter":
        case "year":
          // For longer periods, show broader revenue context
          const yearlyRevenuePadding = Math.max(range * 0.25, 5000);
          return [
            Math.max(0, minValue - yearlyRevenuePadding),
            maxValue + yearlyRevenuePadding,
          ];

        default:
          return [0, "auto"];
      }
    }

    // Default fallback
    return [0, "auto"];
  };

  const renderChart = () => {
    if (!currentTab) return null;

    const chartConfig = currentTab.metrics.reduce((acc, metric) => {
      acc[metric.key] = { color: metric.color };
      return acc;
    }, {} as any);

    // For the new design, we'll use a single line chart with area fill
    const primaryMetric = currentTab.metrics[0];
    if (!primaryMetric) return null;

    const chartData = getChartData();

    // Determine the correct data key based on timeframe and tab
    let dataKey = primaryMetric.key;
    if (activeTab === "utilization") {
      dataKey = "overall";
    } else if (activeTab === "revenue") {
      dataKey = "total";
    } else if (activeTab === "members") {
      dataKey = "totalMembers";
    }

    return (
      <ChartContainer config={chartConfig} className="aspect-[none] h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 20, right: 30, left: 20, bottom: 40 }}
          >
            <defs>
              <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--line-chart-stroke)"
                  stopOpacity={0.2}
                />

                <stop
                  offset="100%"
                  stopColor="var(--line-chart-stroke)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="none"
              stroke="var(--chart-grid)"
              strokeOpacity={0.4}
              horizontal={false}
            />

            <XAxis
              dataKey={
                selectedTimeframe === "yesterday"
                  ? "time"
                  : selectedTimeframe === "7days"
                    ? "day"
                    : selectedTimeframe === "30days"
                      ? "week"
                      : "month"
              }
              stroke="var(--chart-text)"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              fontWeight={500}
              tick={{ dy: 10 }}
            />

            <YAxis
              stroke="var(--chart-text)"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              fontWeight={500}
              tick={{ dx: -10 }}
              domain={getYAxisDomain(chartData, dataKey)}
              tickFormatter={(value) => {
                if (activeTab === "members") {
                  return value >= 1000
                    ? `${(value / 1000).toFixed(1)}k`
                    : value.toString();
                } else if (activeTab === "revenue") {
                  return value >= 1000
                    ? `${(value / 1000).toFixed(0)}k`
                    : `${value}`;
                } else if (activeTab === "utilization") {
                  return `${value}%`;
                }
                return value.toString();
              }}
            />

            <ChartTooltip content={<CustomTooltip />} />

            <Area
              type="monotone"
              dataKey={dataKey}
              stroke="var(--line-chart-stroke)"
              strokeWidth={2}
              fill="url(#areaGradient)"
              dot={{
                fill: "var(--line-chart-stroke)",
                strokeWidth: 2,
                r: 4, // Show data points for better visibility
                stroke: "var(--bg-elev-1)",
              }}
              activeDot={{
                r: 8,
                stroke: "var(--line-chart-stroke)",
                strokeWidth: 3,
                fill: "var(--bg-elev-1)",
                filter: "drop-shadow(0 2px 4px var(--shadow-color))",
              }}
              className="transition-all duration-300"
              style={{
                filter: "drop-shadow(0 2px 8px var(--shadow-color))",
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartContainer>
    );
  };

  return (
    <div
      className={cn(
        "theme-surface-card rounded-lg theme-border border p-6 theme-shadow-sm",
        className
      )}
    >
      {/* Header with improved layout - Date selector and content moved up */}
      <div className="flex items-start justify-between mb-6">
        {/* Left side - View Switcher and Dynamic Headline moved up */}
        <div className="flex-1 space-y-4">
          {/* View Switcher - Discrete Design */}
          <div className="flex items-center space-x-1 theme-surface-subtle rounded-lg p-1.5 theme-border border w-fit">
            {tabs.map((tab) => {
              // Map the tab labels to the requested format
              const displayLabel =
                tab.id === "members"
                  ? "Members"
                  : tab.id === "revenue"
                    ? "Revenue"
                    : tab.id === "utilization"
                      ? "Utilisation"
                      : tab.label;

              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={cn(
                    "px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 theme-focus-ring",
                    activeTab === tab.id
                      ? "theme-surface-card theme-text-primary theme-shadow-sm theme-border border"
                      : "theme-text-secondary hover:theme-text-primary hover:theme-bg-elev-2"
                  )}
                >
                  {displayLabel}
                </button>
              );
            })}
          </div>

          {/* Dynamic Headline */}
          {currentTab && (
            <div>
              <h4 className="text-lg font-semibold theme-text-primary">
                {currentTab.id === "members" &&
                  "Members – Number of Active Members"}
                {currentTab.id === "revenue" && "Revenue – Total Revenue"}
                {currentTab.id === "utilization" &&
                  "Utilisation – % of Capacity Used"}
              </h4>
              <p className="text-sm theme-text-secondary mt-1">
                {currentTab.id === "members" &&
                  "Track member growth and engagement over time"}
                {currentTab.id === "revenue" &&
                  "Monitor revenue performance and trends"}
                {currentTab.id === "utilization" &&
                  "Analyze facility capacity utilization rates"}
              </p>
            </div>
          )}
        </div>

        {/* Right side - Date selector */}
        <div className="flex-shrink-0">
          <Select
            value={selectedTimeframe}
            onValueChange={handleTimeframeChange}
          >
            <SelectTrigger className="w-44 h-9 rounded-lg theme-border theme-surface-card theme-text-primary hover:theme-bg-elev-2 transition-colors theme-focus-ring">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="rounded-lg theme-border theme-surface-card theme-shadow-md theme-text-primary">
              {timeframes.map((timeframe) => (
                <SelectItem
                  key={timeframe.value}
                  value={timeframe.value}
                  className="rounded-md"
                >
                  {timeframe.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Chart and Sub Stats Container */}
      <div className="space-y-6">
        {/* Chart - Enhanced Design */}
        <div className="relative theme-surface-subtle rounded-lg p-4 theme-border border">
          {isLoading && (
            <div className="absolute inset-0 theme-surface-card/90 backdrop-blur-sm flex items-center justify-center z-10 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 theme-accent-bg rounded-full animate-pulse" />

                <div
                  className="w-3 h-3 theme-accent-bg rounded-full animate-pulse"
                  style={{ animationDelay: "0.1s" }}
                />

                <div
                  className="w-3 h-3 theme-accent-bg rounded-full animate-pulse"
                  style={{ animationDelay: "0.2s" }}
                />
              </div>
            </div>
          )}
          <div
            className={cn(
              "transition-opacity duration-300",
              isLoading && "opacity-30"
            )}
          >
            {renderChart()}
          </div>
        </div>

        {/* Sub Stats - Dynamic based on selected tab */}
        {currentTab?.subStats && (
          <div className="theme-surface-subtle rounded-lg theme-border border">
            <div className="flex items-center justify-between p-4 border-b theme-border">
              <div className="text-sm theme-text-secondary">
                Detailed breakdowns available in comprehensive reports
              </div>
              <Link
                to="/insights/reports"
                className="inline-flex items-center text-sm font-medium theme-accent hover:theme-accent-strong transition-colors theme-focus-ring rounded"
              >
                View Detailed Reports
                <ExternalLinkIcon className="w-4 h-4 ml-1" />
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-8 p-8">
              {currentTab.subStats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-xs font-medium theme-text-muted uppercase tracking-wide mb-3">
                    {stat.label}
                  </div>
                  <div className="flex items-center justify-center space-x-3">
                    <div className="text-3xl font-bold theme-text-primary tabular-nums">
                      {typeof stat.value === "number" &&
                      stat.label.toLowerCase().includes("value")
                        ? `${stat.value}`
                        : typeof stat.value === "number" &&
                            (stat.label.toLowerCase().includes("rate") ||
                              stat.label.toLowerCase().includes("percentage") ||
                              stat.label.toLowerCase().includes("occupancy") ||
                              stat.label.toLowerCase().includes("utilisation"))
                          ? `${stat.value}%`
                          : typeof stat.value === "number"
                            ? stat.value.toLocaleString()
                            : stat.value}
                    </div>
                    {stat.trend && (
                      <div
                        className={`text-base font-medium tabular-nums ${
                          stat.trend.isPositive
                            ? "theme-success"
                            : "theme-error"
                        }`}
                      >
                        {stat.trend.isPositive ? "+" : ""}
                        {stat.trend.value}%
                      </div>
                    )}
                  </div>
                  {stat.trend && (
                    <div className="text-xs theme-text-muted mt-2">
                      vs last period
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
