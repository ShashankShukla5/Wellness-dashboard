import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ArrowLeftIcon,
  DownloadIcon,
  ShareIcon,
  MoreHorizontalIcon,
  LightbulbIcon,
  SettingsIcon,
  BookmarkIcon,
} from "lucide-react";
import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  AreaChart,
  Area,
} from "recharts";
import { ChartContainer, ChartTooltip } from "@/components/ui/chart";
import {
  reportTemplates,
  reportFilters,
  sampleReportData,
} from "@/ui/data/insights-analytics-data";

export default function ReportDetail() {
  const { reportId } = useParams();
  const navigate = useNavigate();

  // Default to revenue_analysis if no reportId or invalid reportId
  const validReportId =
    reportTemplates.find((t) => t.id === reportId)?.id || "revenue_analysis";

  const [selectedServiceType, setSelectedServiceType] = useState("fitness");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [selectedMemberStatus, setSelectedMemberStatus] = useState("all");
  const [selectedDate, setSelectedDate] = useState("march_25");
  const [chartType, setChartType] = useState("line");
  const [timeRange, setTimeRange] = useState("past_30_days");
  const [isBookmarked, setIsBookmarked] = useState(false);

  const currentTemplate = reportTemplates.find((t) => t.id === validReportId);
  const reportData =
    sampleReportData[validReportId] || sampleReportData.revenue_analysis;

  const chartConfig = {};

  // Removed handleBack function - using Link component instead

  const renderChart = () => {
    const commonProps = {
      data: reportData.chartData,
      className: "w-full h-full",
    };

    switch (chartType) {
      case "bar":
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />

            <XAxis dataKey="date" stroke="#64748b" fontSize={12} />

            <Bar dataKey="fitness" fill="#1f2937" radius={[2, 2, 0, 0]} />

            <Bar dataKey="spa" fill="#8B5CF6" radius={[2, 2, 0, 0]} />

            <Bar dataKey="events" fill="#a78bfa" radius={[2, 2, 0, 0]} />
          </BarChart>
        );

      case "area":
        return (
          <AreaChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />

            <XAxis dataKey="date" stroke="#64748b" fontSize={12} />

            <Area
              type="monotone"
              dataKey="fitness"
              stackId="1"
              stroke="#1f2937"
              fill="#1f2937"
              fillOpacity={0.6}
            />

            <Area
              type="monotone"
              dataKey="spa"
              stackId="1"
              stroke="#8B5CF6"
              fill="#8B5CF6"
              fillOpacity={0.6}
            />

            <Area
              type="monotone"
              dataKey="events"
              stackId="1"
              stroke="#a78bfa"
              fill="#a78bfa"
              fillOpacity={0.6}
            />
          </AreaChart>
        );

      default:
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />

            <XAxis dataKey="date" stroke="#64748b" fontSize={12} />

            <Line
              type="monotone"
              dataKey="fitness"
              stroke="#1f2937"
              strokeWidth={3}
              dot={{ r: 4, fill: "#1f2937" }}
            />

            <Line
              type="monotone"
              dataKey="spa"
              stroke="#8B5CF6"
              strokeWidth={2}
              dot={{ r: 3, fill: "#8B5CF6" }}
            />

            <Line
              type="monotone"
              dataKey="events"
              stroke="#a78bfa"
              strokeWidth={2}
              dot={{ r: 3, fill: "#a78bfa" }}
            />
          </LineChart>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <Link to="/insights/reports">
                <Button variant="ghost" size="sm" className="h-9 px-2">
                  <ArrowLeftIcon className="w-4 h-4 mr-2" />
                  Back to Reports
                </Button>
              </Link>

              <div className="h-6 w-px bg-slate-300" />

              <div>
                <h1 className="text-2xl font-bold text-slate-900 mb-1">
                  {currentTemplate?.title || "Revenue Analysis"}
                </h1>
                <p className="text-slate-600 text-sm">
                  {currentTemplate?.description ||
                    "Comprehensive revenue breakdown by service, time, and member segments"}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsBookmarked(!isBookmarked)}
                className={`h-9 ${isBookmarked ? "text-indigo-600" : "text-slate-600"}`}
              >
                <BookmarkIcon
                  className={`w-4 h-4 ${isBookmarked ? "fill-current" : ""}`}
                />
              </Button>

              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-40 h-9">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="past_7_days">Past 7 days</SelectItem>
                  <SelectItem value="past_30_days">Past 30 days</SelectItem>
                  <SelectItem value="past_90_days">Past 90 days</SelectItem>
                  <SelectItem value="past_6_months">Past 6 months</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline" size="sm" className="h-9">
                <DownloadIcon className="w-4 h-4 mr-2" />
                Export
              </Button>

              <Button variant="outline" size="sm" className="h-9">
                <ShareIcon className="w-4 h-4 mr-2" />
                Share
              </Button>

              <Button variant="outline" size="sm" className="h-9">
                <SettingsIcon className="w-4 h-4 mr-2" />
                Configure
              </Button>

              <Button variant="outline" size="sm" className="h-9">
                <MoreHorizontalIcon className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Chart Type Selector */}
          <div className="flex space-x-2 mb-6">
            {currentTemplate?.availableCharts?.map((type) => (
              <Button
                key={type}
                variant={chartType === type ? "default" : "outline"}
                size="sm"
                onClick={() => setChartType(type)}
                className="h-8 capitalize"
              >
                {type} Chart
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-12 gap-8">
          {/* Filters Sidebar */}
          <div className="col-span-3 space-y-6">
            <div className="bg-white border border-slate-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                Filters
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-slate-900 mb-2 block">
                    Service Type
                  </label>
                  <Select
                    value={selectedServiceType}
                    onValueChange={setSelectedServiceType}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {reportFilters.serviceType.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-900 mb-2 block">
                    Location
                  </label>
                  <Select
                    value={selectedLocation}
                    onValueChange={setSelectedLocation}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {reportFilters.location.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-900 mb-2 block">
                    Member Status
                  </label>
                  <Select
                    value={selectedMemberStatus}
                    onValueChange={setSelectedMemberStatus}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {reportFilters.memberStatus.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-900 mb-2 block">
                    Date
                  </label>
                  <Select value={selectedDate} onValueChange={setSelectedDate}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="march_25">March 25</SelectItem>
                      <SelectItem value="march_24">March 24</SelectItem>
                      <SelectItem value="march_23">March 23</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <div className="flex space-x-2">
                    <Button size="sm" className="flex-1">
                      Apply filters
                    </Button>
                    <Button variant="outline" size="sm">
                      Reset
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Chart Area */}
          <div className="col-span-6 space-y-6">
            {/* Summary Card */}
            <div className="bg-white border border-slate-200 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-900">
                  Total Revenue
                </h3>
                <div className="flex space-x-2">
                  <Badge variant="outline">Day</Badge>
                  <Badge variant="default">Week</Badge>
                  <Badge variant="outline">Month</Badge>
                </div>
              </div>

              <div className="text-3xl font-bold text-slate-900 mb-2">
                ${reportData.summary.totalRevenue.toLocaleString()}
              </div>

              {/* Chart */}
              <div className="h-64 mt-4">
                <ChartContainer
                  config={chartConfig}
                  className="aspect-[none] h-full"
                >
                  <ChartTooltip />

                  {renderChart()}
                </ChartContainer>
              </div>

              <div className="flex items-center space-x-4 mt-4 text-sm">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-gray-800 rounded-full mr-2"></div>
                  Fitness
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-purple-600 rounded-full mr-2"></div>
                  Spa
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-purple-400 rounded-full mr-2"></div>
                  Events
                </div>
              </div>
            </div>

            {/* Data Table */}
            <div className="bg-white border border-slate-200 rounded-lg">
              <div className="p-6 border-b border-slate-200">
                <h3 className="text-lg font-semibold text-slate-900">
                  Detailed Breakdown
                </h3>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Fitness</TableHead>
                    <TableHead className="text-right">Spa</TableHead>
                    <TableHead className="text-right">Events</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {reportData.tableData.map((row) => (
                    <TableRow key={row.date}>
                      <TableCell className="font-medium">{row.date}</TableCell>
                      <TableCell className="text-right">
                        ${row.fitness.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right">
                        ${row.spa.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right">
                        ${row.events.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        ${row.total.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              <div className="p-4 border-t border-slate-200 flex items-center justify-between text-sm text-slate-600">
                <span>Showing 5 of 30 entries</span>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm" disabled>
                    Previous
                  </Button>
                  <Button variant="outline" size="sm">
                    1
                  </Button>
                  <Button variant="outline" size="sm">
                    Next
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Insight Sidebar */}
          <div className="col-span-3">
            <div className="bg-white border border-slate-200 rounded-lg p-6">
              <div className="flex items-center space-x-2 mb-4">
                <LightbulbIcon className="w-5 h-5 text-yellow-600" />

                <h3 className="text-lg font-semibold text-slate-900">
                  AI Insights
                </h3>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-blue-900 font-medium mb-2">
                    Revenue Trend
                  </p>
                  <p className="text-sm text-blue-800">
                    Spa revenue increased 12% since last month compared to the
                    previous year.
                  </p>
                </div>

                <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <p className="text-sm text-amber-900 font-medium mb-2">
                    Optimization Opportunity
                  </p>
                  <p className="text-sm text-amber-800">
                    Consider expanding spa services during peak hours to
                    maximize revenue potential.
                  </p>
                </div>

                <Button variant="outline" size="sm" className="w-full">
                  View All Insights
                </Button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white border border-slate-200 rounded-lg mt-6">
              <div className="p-4 border-b border-slate-200">
                <h4 className="font-medium text-slate-900">Quick Stats</h4>
              </div>

              <div className="p-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Top Service</span>
                  <span className="font-medium">Spa Services</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Growth Rate</span>
                  <span className="font-medium text-green-600">+12.5%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Avg Daily</span>
                  <span className="font-medium">$5,226</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Peak Day</span>
                  <span className="font-medium">Saturday</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
