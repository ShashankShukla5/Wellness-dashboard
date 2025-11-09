import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ReportJourneyModal from "@/ui/components/report-journey-modal";
import DepartmentSelectionModal from "@/ui/components/department-selection-modal";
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
  SearchIcon,
  PlusIcon,
  DownloadIcon,
  MoreHorizontalIcon,
  BarChart3Icon,
  EyeIcon,
  EditIcon,
  CopyIcon,
  TrashIcon,
  SparklesIcon,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { reportTemplates } from "@/ui/data/insights-analytics-data";

// Extended report data with additional metadata
const reportsData = [
  {
    id: "revenue_analysis",
    name: "Revenue Analysis",
    description:
      "Comprehensive revenue breakdown by service, time, and member segments",
    category: "Financial",
    lastRun: "2024-01-30",
    createdBy: "Admin User",
    status: "active",
    views: 156,
    isScheduled: true,
    scheduleFrequency: "Daily",
    tags: ["Revenue", "Financial", "KPI"],
  },
  {
    id: "member_engagement",
    name: "Member Engagement Report",
    description: "Track member activity, retention, and engagement metrics",
    category: "Members",
    lastRun: "2024-01-29",
    createdBy: "Sarah Johnson",
    status: "active",
    views: 89,
    isScheduled: false,
    scheduleFrequency: null,
    tags: ["Members", "Engagement", "Retention"],
  },
  {
    id: "facility_utilization",
    name: "Facility Utilization",
    description:
      "Analyze facility usage patterns, peak hours, and capacity optimization",
    category: "Operations",
    lastRun: "2024-01-28",
    createdBy: "Mike Chen",
    status: "active",
    views: 234,
    isScheduled: true,
    scheduleFrequency: "Weekly",
    tags: ["Operations", "Utilization", "Capacity"],
  },
  {
    id: "service_performance",
    name: "Service Performance",
    description:
      "Compare service popularity, revenue, and profitability metrics",
    category: "Services",
    lastRun: "2024-01-27",
    createdBy: "Lisa Rodriguez",
    status: "active",
    views: 67,
    isScheduled: true,
    scheduleFrequency: "Weekly",
    tags: ["Services", "Performance", "Revenue"],
  },
  {
    id: "staff_productivity",
    name: "Staff Productivity Analysis",
    description:
      "Track staff performance, utilization, and productivity metrics",
    category: "HR",
    lastRun: "2024-01-25",
    createdBy: "Admin User",
    status: "draft",
    views: 23,
    isScheduled: false,
    scheduleFrequency: null,
    tags: ["Staff", "Productivity", "HR"],
  },
  {
    id: "marketing_roi",
    name: "Marketing ROI Report",
    description:
      "Analyze marketing campaign effectiveness and return on investment",
    category: "Marketing",
    lastRun: "2024-01-24",
    createdBy: "Emma Wilson",
    status: "active",
    views: 145,
    isScheduled: true,
    scheduleFrequency: "Monthly",
    tags: ["Marketing", "ROI", "Campaigns"],
  },
];

const statusConfig = {
  active: {
    label: "Active",
    color: "bg-green-100 text-green-800 border-green-200",
  },
  draft: {
    label: "Draft",
    color: "bg-gray-100 text-gray-800 border-gray-200",
  },
  archived: {
    label: "Archived",
    color: "bg-red-100 text-red-800 border-red-200",
  },
};

export default function ReportsListing() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [isJourneyModalOpen, setIsJourneyModalOpen] = useState(false);
  const [isDepartmentSelectionOpen, setIsDepartmentSelectionOpen] =
    useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState("all");

  const handleDepartmentSelect = (department: string) => {
    setSelectedDepartment(department);
    setIsJourneyModalOpen(true);
  };

  const filteredReports = reportsData.filter((report) => {
    const matchesSearch =
      report.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      );
    const matchesCategory =
      selectedCategory === "all" || report.category === selectedCategory;
    const matchesStatus =
      selectedStatus === "all" || report.status === selectedStatus;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const categories = [
    "all",
    ...Array.from(new Set(reportsData.map((r) => r.category))),
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 mb-2">
                Reports
              </h1>
              <p className="text-slate-600">
                Generate and view detailed reports and analytics
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                className="h-9"
                onClick={() => setIsDepartmentSelectionOpen(true)}
              >
                <SparklesIcon className="w-4 h-4 mr-2" />
                Generate Report Journey
              </Button>
              <Button variant="outline" size="sm" className="h-9">
                <DownloadIcon className="w-4 h-4 mr-2" />
                Export All
              </Button>
              <Button
                size="sm"
                className="bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700 shadow-lg shadow-indigo-900/25 rounded-xl font-semibold h-9"
              >
                <PlusIcon className="w-4 h-4 mr-2" />
                New Report
              </Button>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex items-center space-x-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />

              <Input
                placeholder="Search reports..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-9"
              />
            </div>

            <Select
              value={selectedCategory}
              onValueChange={setSelectedCategory}
            >
              <SelectTrigger className="w-40 h-9">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category === "all" ? "All Categories" : category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-32 h-9">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Results Summary */}
          <div className="flex items-center justify-between text-sm text-slate-600 mb-4">
            <span>
              Showing {filteredReports.length} of {reportsData.length} reports
            </span>
            <div className="flex items-center space-x-4">
              <span>Sort by:</span>
              <Select defaultValue="name">
                <SelectTrigger className="w-32 h-8 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="lastRun">Last Run</SelectItem>
                  <SelectItem value="views">Views</SelectItem>
                  <SelectItem value="category">Category</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Reports Table */}
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50">
                <TableHead className="font-semibold">Report</TableHead>
                <TableHead className="font-semibold">Category</TableHead>
                <TableHead className="font-semibold">Last Viewed</TableHead>
                <TableHead className="font-semibold">Created By</TableHead>
                <TableHead className="font-semibold w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReports.map((report) => {
                return (
                  <TableRow
                    key={report.id}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <TableCell>
                      <div className="flex-1 min-w-0">
                        <Link
                          to={`/insights/reports/${report.id}`}
                          className="font-medium text-slate-900 hover:text-indigo-600 transition-colors block"
                        >
                          {report.name}
                        </Link>
                        <p className="text-sm text-slate-600 mt-1 line-clamp-2">
                          {report.description}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="text-slate-600">
                      {report.category}
                    </TableCell>
                    <TableCell className="text-slate-600">
                      {new Date(report.lastRun).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-slate-600">
                      {report.createdBy}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                          >
                            <MoreHorizontalIcon className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                          <DropdownMenuItem asChild>
                            <Link
                              to={`/insights/reports/${report.id}`}
                              className="flex items-center"
                            >
                              <EyeIcon className="w-4 h-4 mr-2" />
                              View Report
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <EditIcon className="w-4 h-4 mr-2" />
                            Edit Report
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <CopyIcon className="w-4 h-4 mr-2" />
                            Duplicate
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">
                            <TrashIcon className="w-4 h-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>

          {filteredReports.length === 0 && (
            <div className="p-12 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3Icon className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-medium text-slate-900 mb-2">
                No reports found
              </h3>
              <p className="text-slate-600 mb-4">
                {searchQuery ||
                selectedCategory !== "all" ||
                selectedStatus !== "all"
                  ? "Try adjusting your search or filters"
                  : "Get started by creating your first report"}
              </p>
              <Button size="sm">
                <PlusIcon className="w-4 h-4 mr-2" />
                Create Report
              </Button>
            </div>
          )}
        </div>

        {/* Pagination */}
        {filteredReports.length > 0 && (
          <div className="flex items-center justify-between mt-6">
            <div className="text-sm text-slate-600">
              Showing 1 to {filteredReports.length} of {filteredReports.length}{" "}
              results
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" disabled>
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="bg-indigo-50 text-indigo-600 border-indigo-200"
              >
                1
              </Button>
              <Button variant="outline" size="sm" disabled>
                Next
              </Button>
            </div>
          </div>
        )}

        {/* Department Selection Modal */}
        <DepartmentSelectionModal
          isOpen={isDepartmentSelectionOpen}
          onClose={() => setIsDepartmentSelectionOpen(false)}
          onSelectDepartment={handleDepartmentSelect}
        />

        {/* Report Journey Modal */}
        <ReportJourneyModal
          isOpen={isJourneyModalOpen}
          onClose={() => setIsJourneyModalOpen(false)}
          department={selectedDepartment}
        />
      </div>
    </div>
  );
}
