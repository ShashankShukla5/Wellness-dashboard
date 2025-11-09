import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EyeIcon, SettingsIcon } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { ChartContainer, ChartTooltip } from "@/components/ui/chart";

interface ChartData {
  id: string;
  title: string;
  description: string;
  type: "line" | "bar" | "donut" | "area";
  timeRange: string;
  data: any[];
}

interface InsightsChartTileProps {
  chart: ChartData;
  onViewData: (chartId: string) => void;
  className?: string;
}

const COLORS = ["#8B5CF6", "#A78BFA", "#C4B5FD", "#E9D5FF", "#F3E8FF"];

export default function InsightsChartTile({
  chart,
  onViewData,
  className = "",
}: InsightsChartTileProps) {
  const [selectedTimeRange, setSelectedTimeRange] = useState(chart.timeRange);

  const renderChart = () => {
    const chartConfig = {};

    switch (chart.type) {
      case "line":
        return (
          <ChartContainer config={chartConfig} className="aspect-[none] h-64">
            <ChartTooltip />

            <LineChart data={chart.data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />

              <XAxis
                dataKey="date"
                tickFormatter={(value) => {
                  const date = new Date(value);
                  return date.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  });
                }}
                stroke="#64748b"
                fontSize={12}
              />

              <Line
                type="monotone"
                dataKey="value"
                stroke="var(--line-chart-stroke)"
                strokeWidth={2}
                dot={false}
                fill="url(#purpleGradient)"
              />

              <defs>
                <linearGradient id="purpleGradient" x1="0" y1="0" x2="0" y2="1">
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
            </LineChart>
          </ChartContainer>
        );

      case "bar":
        return (
          <ChartContainer config={chartConfig} className="aspect-[none] h-64">
            <ChartTooltip />

            <BarChart data={chart.data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />

              <XAxis
                dataKey="category"
                stroke="#64748b"
                fontSize={12}
                angle={-45}
                textAnchor="end"
                height={80}
              />

              <Bar dataKey="value" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ChartContainer>
        );

      case "donut":
        return (
          <ChartContainer config={chartConfig} className="aspect-[none] h-64">
            <ChartTooltip />

            <PieChart>
              <Pie
                data={chart.data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
              >
                {chart.data.map((entry: any, index: number) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>
        );

      case "area":
        return (
          <ChartContainer config={chartConfig} className="aspect-[none] h-64">
            <ChartTooltip />

            <AreaChart data={chart.data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />

              <XAxis dataKey="time" stroke="#64748b" fontSize={12} />

              <Area
                type="monotone"
                dataKey="monday"
                stackId="1"
                stroke="var(--line-chart-stroke)"
                fill="var(--line-chart-stroke)"
                fillOpacity={0.2}
                strokeWidth={2}
              />

              <Area
                type="monotone"
                dataKey="tuesday"
                stackId="1"
                stroke="var(--chart-2)"
                fill="var(--chart-2)"
                fillOpacity={0.15}
                strokeWidth={2}
              />

              <Area
                type="monotone"
                dataKey="wednesday"
                stackId="1"
                stroke="var(--chart-3)"
                fill="var(--chart-3)"
                fillOpacity={0.15}
                strokeWidth={2}
              />
            </AreaChart>
          </ChartContainer>
        );

      default:
        return (
          <div className="h-64 bg-slate-100 rounded-lg flex items-center justify-center">
            Chart
          </div>
        );
    }
  };

  return (
    <div
      className={`bg-white rounded-xl border border-slate-200/60 p-6 hover:shadow-lg transition-all duration-200 group ${className}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <h3 className="text-lg font-semibold text-slate-900">
              {chart.title}
            </h3>
            <Badge variant="outline" className="text-xs">
              {chart.type}
            </Badge>
          </div>
          <p className="text-sm text-slate-600 mb-3">{chart.description}</p>

          {/* Time Range Selector */}
          <Select
            value={selectedTimeRange}
            onValueChange={setSelectedTimeRange}
          >
            <SelectTrigger className="w-40 h-8 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Last 7 Days">Last 7 Days</SelectItem>
              <SelectItem value="Last 30 Days">Last 30 Days</SelectItem>
              <SelectItem value="Last 90 Days">Last 90 Days</SelectItem>
              <SelectItem value="Last 6 Months">Last 6 Months</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewData(chart.id)}
            className="h-8 px-3 text-xs"
          >
            <EyeIcon className="w-3 h-3 mr-1" />
            View Data
          </Button>
          <Button variant="outline" size="sm" className="h-8 px-3 text-xs">
            <SettingsIcon className="w-3 h-3" />
          </Button>
        </div>
      </div>

      {/* Chart */}
      <div className="cursor-pointer" onClick={() => onViewData(chart.id)}>
        {renderChart()}
      </div>
    </div>
  );
}
