import { useState } from "react";
import { Link } from "react-router-dom";

import DashboardChart from "@/ui/components/dashboard-chart";
import AIInsightCard from "@/ui/components/ai-insight-card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  CalendarIcon,
  DownloadIcon,
  FilterIcon,
  RefreshCwIcon,
  ExternalLinkIcon,
} from "lucide-react";

// Import data
import {
  memberStats,
  membershipTrends,
  engagementData,
  revenueData,
  utilizationData,
  yesterdayHourlyData,
  weeklyData,
  monthlyWeeklyData,
  quarterlyData,
  yearlyData,
} from "@/ui/data/member-data";
import { bookingStats } from "@/ui/data/booking-data";
import {
  aiInsights,
  dashboardMetrics,
  performanceData,
  departmentBreakdown,
} from "@/ui/data/insights-data";

export default function Dashboard() {
  const [selectedTimeframe, setSelectedTimeframe] = useState("30days");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1500);
  };

  const handleInsightAction = (action: string) => {
    console.log(`Insight action triggered: ${action}`);
    // Handle different actions like schedule_pt, member_outreach, etc.
  };

  // Chart configuration with sub-stats for each view
  const chartTabs = [
    {
      id: "members",
      label: "Total Members",
      metrics: [
        {
          key: "totalMembers",
          label: "Total Members",
          color: "#a259ff", // Purple as specified
        },
      ],

      subStats: [
        {
          label: "Retention",
          value: memberStats.retention,
          trend: {
            value: 2.4,
            isPositive: true,
          },
        },
        {
          label: "New Members",
          value: memberStats.newMembers,
          trend: {
            value: 15.2,
            isPositive: true,
          },
        },
        {
          label: "Avg Membership Value",
          value: memberStats.avgValue,
          trend: {
            value: 3.8,
            isPositive: true,
          },
        },
      ],
    },
    {
      id: "revenue",
      label: "Total Revenue",
      metrics: [
        {
          key: "total",
          label: "Total Revenue",
          color: "#a259ff", // Purple as specified
        },
      ],

      subStats: [
        {
          label: "Total Bookings",
          value: bookingStats.totalBookings,
          trend: {
            value: bookingStats.trend.bookings,
            isPositive: true,
          },
        },
        {
          label: "Avg Booking Value",
          value: bookingStats.avgBookingValue,
          trend: {
            value: 8.5,
            isPositive: true,
          },
        },
        {
          label: "Target Achievement",
          value: 94.2,
          trend: {
            value: 12.3,
            isPositive: true,
          },
        },
      ],
    },
    {
      id: "utilization",
      label: "Utilization",
      metrics: [
        {
          key: "overall",
          label: "Total Percentage Utilisation",
          color: "#a259ff", // Purple as specified
        },
      ],

      subStats: [
        {
          label: "Class Occupancy",
          value: 82.5,
          trend: {
            value: 6.2,
            isPositive: true,
          },
        },
        {
          label: "Treatment Room Utilisation",
          value: 89.3,
          trend: {
            value: 4.7,
            isPositive: true,
          },
        },
        {
          label: "PT Time Booked",
          value: 76.8,
          trend: {
            value: 11.4,
            isPositive: true,
          },
        },
      ],
    },
  ];

  const timeframes = [
    { value: "yesterday", label: "Yesterday" },
    { value: "7days", label: "Last 7 Days" },
    { value: "30days", label: "Last 30 Days" },
    { value: "quarter", label: "Last Quarter" },
    { value: "year", label: "Last Year" },
  ];

  return (
    <div className="space-y-6">
      {/* KPI Bar - Metric Summary */}
      <div className="theme-surface-card theme-border border rounded-lg theme-shadow-sm">
        <div className="flex items-center justify-between p-4 border-b theme-border">
          <div className="text-sm theme-text-secondary">
            All metrics are sourced from detailed reports in the insights
            section
          </div>
          <Link
            to="/insights/reports"
            className="inline-flex items-center text-sm font-medium theme-accent hover:theme-accent-strong transition-colors theme-focus-ring rounded"
          >
            View Reports
            <ExternalLinkIcon className="w-4 h-4 ml-1" />
          </Link>
        </div>
        <div className="flex divide-x theme-divider">
          <div className="flex-1 px-6 py-4">
            <div className="text-xs font-medium theme-text-muted uppercase tracking-wide mb-1">
              TOTAL MEMBERS
            </div>
            <div className="flex items-baseline space-x-2">
              <div className="text-2xl font-bold theme-text-primary tabular-nums">
                2,847
              </div>
              <div className="text-sm font-medium theme-success">+12.5%</div>
            </div>
            <div className="text-xs theme-text-muted mt-1">vs last month</div>
          </div>

          <div className="flex-1 px-6 py-4">
            <div className="text-xs font-medium theme-text-muted uppercase tracking-wide mb-1">
              PAID MEMBERS
            </div>
            <div className="flex items-baseline space-x-2">
              <div className="text-2xl font-bold theme-text-primary tabular-nums">
                2,156
              </div>
              <div className="text-sm font-medium theme-success">+8.3%</div>
            </div>
            <div className="text-xs theme-text-muted mt-1">
              Active subscriptions
            </div>
          </div>

          <div className="flex-1 px-6 py-4">
            <div className="text-xs font-medium theme-text-muted uppercase tracking-wide mb-1">
              GUESTS
            </div>
            <div className="flex items-baseline space-x-2">
              <div className="text-2xl font-bold theme-text-primary tabular-nums">
                691
              </div>
              <div className="text-sm font-medium theme-error">-2.1%</div>
            </div>
            <div className="text-xs theme-text-muted mt-1">Guest passes</div>
          </div>

          <div className="flex-1 px-6 py-4">
            <div className="text-xs font-medium theme-text-muted uppercase tracking-wide mb-1">
              TOTAL REVENUE
            </div>
            <div className="flex items-baseline space-x-2">
              <div className="text-2xl font-bold theme-text-primary tabular-nums">
                $156.8K
              </div>
              <div className="text-sm font-medium theme-success">+2.3%</div>
            </div>
            <div className="text-xs theme-text-muted mt-1">This month</div>
          </div>
        </div>
      </div>

      {/* Main Visualization Panel - Full Width */}
      <div>
        <DashboardChart
          title="Business Analytics"
          data={membershipTrends}
          revenueData={revenueData}
          utilizationData={utilizationData}
          yesterdayHourlyData={yesterdayHourlyData}
          weeklyData={weeklyData}
          monthlyWeeklyData={monthlyWeeklyData}
          quarterlyData={quarterlyData}
          yearlyData={yearlyData}
          tabs={chartTabs}
          timeframes={timeframes}
          defaultTimeframe={selectedTimeframe}
          chartType="line"
        />
      </div>

      {/* AI Insights Section - Clean Design */}
      <div className="theme-surface-card rounded-lg theme-border border p-6 theme-shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold theme-text-primary">AI Insights</h3>
          <Button
            variant="outline"
            size="sm"
            className="rounded-lg theme-border hover:theme-bg-elev-2 transition-colors font-medium theme-surface-card theme-focus-ring"
          >
            <FilterIcon className="w-4 h-4 mr-2 theme-text-secondary" />

            <span className="theme-text-primary">Filter Insights</span>
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {aiInsights.slice(0, 3).map((insight) => (
            <AIInsightCard
              key={insight.id}
              {...insight}
              onAction={handleInsightAction}
            />
          ))}
        </div>

        {aiInsights.length > 3 && (
          <div className="flex justify-center mt-8">
            <Button
              variant="outline"
              className="rounded-lg theme-border transition-colors font-medium px-6 theme-surface-card theme-text-primary theme-focus-ring"
            >
              View All Insights ({aiInsights.length})
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
