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
  SettingsIcon,
  LightbulbIcon,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { ChartContainer, ChartTooltip } from "@/components/ui/chart";

interface ReportDetailViewProps {
  reportId: string;
  title: string;
  onBack: () => void;
  onViewReport: () => void;
  onConfigure: () => void;
  className?: string;
}

// Sample data for the report
const sampleChartData = [
  { date: "Jan 26", fitness: 4020, spa: 1953, events: 1509, total: 7482 },
  { date: "Jan 27", fitness: 4693, spa: 1953, events: 1509, total: 8155 },
  { date: "Jan 28", fitness: 4020, spa: 1953, events: 1509, total: 7482 },
  { date: "Jan 29", fitness: 4350, spa: 2100, events: 1650, total: 8100 },
  { date: "Jan 30", fitness: 4680, spa: 2250, events: 1750, total: 8680 },
];

const sampleTableData = [
  { date: "Jan 30", fitness: 4680, spa: 2250, events: 1750, total: 8680 },
  { date: "Jan 29", fitness: 4350, spa: 2100, events: 1650, total: 8100 },
  { date: "Jan 28", fitness: 4020, spa: 1953, events: 1509, total: 7482 },
  { date: "Jan 27", fitness: 4693, spa: 1953, events: 1509, total: 8155 },
  { date: "Jan 26", fitness: 4020, spa: 1953, events: 1509, total: 7482 },
];

export default function ReportDetailView({
  reportId,
  title,
  onBack,
  onViewReport,
  onConfigure,
  className = "",
}: ReportDetailViewProps) {
  const [selectedServiceType, setSelectedServiceType] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [selectedMemberStatus, setSelectedMemberStatus] = useState("all");
  const [selectedDate, setSelectedDate] = useState("march_25");

  const chartConfig = {};

  return (
    <div className={`bg-white min-h-screen ${className}`}>
      {/* Header */}
      <div className="border-b border-slate-200 bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                onClick={onBack}
                className="h-9"
              >
                <ArrowLeftIcon className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-xl font-semibold text-slate-900">
                  {title}
                </h1>
                <p className="text-sm text-slate-600">
                  Detailed analysis with configurable filters and data export
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Select value="past_30_days">
                <SelectTrigger className="w-40 h-9">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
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
                <SettingsIcon className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-12 gap-8">
          {/* Filters Sidebar */}
          <div className="col-span-3 space-y-6">
            <div>
              <h3 className="text-sm font-medium text-slate-900 mb-3">
                Service Type
              </h3>
              <Select
                value={selectedServiceType}
                onValueChange={setSelectedServiceType}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Services</SelectItem>
                  <SelectItem value="fitness">Fitness</SelectItem>
                  <SelectItem value="spa">Spa</SelectItem>
                  <SelectItem value="events">Events</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <h3 className="text-sm font-medium text-slate-900 mb-3">
                Location
              </h3>
              <Select
                value={selectedLocation}
                onValueChange={setSelectedLocation}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any</SelectItem>
                  <SelectItem value="main">Main Facility</SelectItem>
                  <SelectItem value="spa_wing">Spa Wing</SelectItem>
                  <SelectItem value="fitness_floor">Fitness Floor</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <h3 className="text-sm font-medium text-slate-900 mb-3">
                Member Status
              </h3>
              <Select
                value={selectedMemberStatus}
                onValueChange={setSelectedMemberStatus}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="premium">Premium</SelectItem>
                  <SelectItem value="basic">Basic</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <h3 className="text-sm font-medium text-slate-900 mb-3">Date</h3>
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

            <div className="pt-4">
              <div className="flex space-x-2">
                <Button size="sm" className="flex-1">
                  Apply filters
                </Button>
                <Button variant="outline" size="sm">
                  reset
                </Button>
              </div>
            </div>
          </div>

          {/* Main Content */}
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
                $8,000
              </div>

              {/* Chart */}
              <div className="h-64 mt-4">
                <ChartContainer
                  config={chartConfig}
                  className="aspect-[none] h-full"
                >
                  <ChartTooltip />

                  <LineChart data={sampleChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />

                    <XAxis dataKey="date" stroke="#64748b" fontSize={12} />

                    <Line
                      type="monotone"
                      dataKey="fitness"
                      stroke="var(--line-chart-stroke)"
                      strokeWidth={2}
                      dot={{ r: 4 }}
                    />

                    <Line
                      type="monotone"
                      dataKey="spa"
                      stroke="var(--chart-2)"
                      strokeWidth={2}
                      dot={{ r: 3 }}
                    />

                    <Line
                      type="monotone"
                      dataKey="events"
                      stroke="var(--chart-3)"
                      strokeWidth={2}
                      dot={{ r: 3 }}
                    />
                  </LineChart>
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
                  Raw Data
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
                  {sampleTableData.map((row) => (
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

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <Button onClick={onViewReport} className="flex-1">
                View Report
              </Button>
              <Button
                variant="outline"
                onClick={onConfigure}
                className="flex-1"
              >
                Configure
              </Button>
            </div>
          </div>

          {/* Insight Sidebar */}
          <div className="col-span-3">
            <div className="bg-white border border-slate-200 rounded-lg p-6">
              <div className="flex items-center space-x-2 mb-4">
                <LightbulbIcon className="w-5 h-5 text-yellow-600" />

                <h3 className="text-lg font-semibold text-slate-900">
                  Insight
                </h3>
              </div>

              <div className="space-y-4">
                <p className="text-slate-700 font-medium">
                  Spa revenue increased 12% since last month compared to the
                  previous year.
                </p>

                <Button variant="outline" size="sm" className="w-full">
                  View suggestion
                </Button>
              </div>
            </div>

            {/* Additional Data Table */}
            <div className="bg-white border border-slate-200 rounded-lg mt-6">
              <div className="p-4 border-b border-slate-200">
                <h4 className="font-medium text-slate-900">Recent Activity</h4>
              </div>

              <div className="p-4 space-y-3">
                {sampleTableData.slice(0, 5).map((row) => (
                  <div key={row.date} className="flex justify-between text-sm">
                    <span className="text-slate-600">{row.date}</span>
                    <span className="font-medium">
                      ${row.total.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="p-4 border-t border-slate-200 flex justify-between text-sm text-slate-600">
                <span>Previous</span>
                <span>1</span>
                <span>Next</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
