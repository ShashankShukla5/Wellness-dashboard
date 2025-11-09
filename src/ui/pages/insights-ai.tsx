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
import { Input } from "@/components/ui/input";

import AIInsightsList from "@/ui/components/ai-insights-list";
import DepartmentSelectionModal from "@/ui/components/department-selection-modal";
import ReportJourneyModal from "@/ui/components/report-journey-modal";
import {
  SearchIcon,
  FilterIcon,
  RefreshCwIcon,
  SparklesIcon,
} from "lucide-react";
import {
  aiInsights,
  insightStatusConfig,
} from "@/ui/data/insights-analytics-data";

export default function InsightsAI() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedImpact, setSelectedImpact] = useState("all");
  const [filteredInsights, setFilteredInsights] = useState(aiInsights);
  const [isDepartmentSelectionOpen, setIsDepartmentSelectionOpen] =
    useState(false);
  const [isJourneyModalOpen, setIsJourneyModalOpen] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState("all");

  const categories = ["all", "Operations", "Retention", "Growth", "Capacity"];
  const statuses = ["all", ...Object.keys(insightStatusConfig)];
  const impactLevels = ["all", "High", "Medium", "Low"];

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    filterInsights(query, selectedCategory, selectedStatus, selectedImpact);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    filterInsights(searchQuery, category, selectedStatus, selectedImpact);
  };

  const handleStatusChange = (status: string) => {
    setSelectedStatus(status);
    filterInsights(searchQuery, selectedCategory, status, selectedImpact);
  };

  const handleImpactChange = (impact: string) => {
    setSelectedImpact(impact);
    filterInsights(searchQuery, selectedCategory, selectedStatus, impact);
  };

  const filterInsights = (
    query: string,
    category: string,
    status: string,
    impact: string
  ) => {
    let filtered = aiInsights;

    if (query) {
      filtered = filtered.filter(
        (insight) =>
          insight.title.toLowerCase().includes(query.toLowerCase()) ||
          insight.summary.toLowerCase().includes(query.toLowerCase())
      );
    }

    if (category !== "all") {
      filtered = filtered.filter(
        (insight) => insight.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (status !== "all") {
      filtered = filtered.filter((insight) => insight.status === status);
    }

    if (impact !== "all") {
      filtered = filtered.filter((insight) => insight.impact === impact);
    }

    setFilteredInsights(filtered);
  };

  const handleViewDetail = (insightId: string) => {
    console.log("View detail for insight:", insightId);
    // Navigate to insight detail page
  };

  const handleSave = (insightId: string) => {
    console.log("Save insight:", insightId);
  };

  const handleShare = (insightId: string) => {
    console.log("Share insight:", insightId);
  };

  const handleExport = (insightId: string) => {
    console.log("Export insight:", insightId);
  };

  const handleRefresh = () => {
    console.log("Refresh AI insights");
    // Simulate refresh
  };

  const handleDepartmentSelect = (department: string) => {
    setSelectedDepartment(department);
    setIsJourneyModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 mb-2">
                AI-Generated Insights
              </h1>
              <p className="text-slate-600">
                Discover actionable recommendations powered by artificial
                intelligence
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsDepartmentSelectionOpen(true)}
                className="h-9 bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200 text-indigo-700 hover:from-indigo-100 hover:to-purple-100"
              >
                <SparklesIcon className="w-4 h-4 mr-2" />
                Generate Report Journey
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                className="h-9"
              >
                <RefreshCwIcon className="w-4 h-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>

          {/* Stats Summary */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-lg border border-slate-200 p-4">
              <div className="text-2xl font-bold text-slate-900">
                {aiInsights.length}
              </div>
              <div className="text-sm text-slate-600">Total Insights</div>
            </div>
            <div className="bg-white rounded-lg border border-slate-200 p-4">
              <div className="text-2xl font-bold text-red-600">
                {
                  aiInsights.filter((i) => i.status === "action_required")
                    .length
                }
              </div>
              <div className="text-sm text-slate-600">Action Required</div>
            </div>
            <div className="bg-white rounded-lg border border-slate-200 p-4">
              <div className="text-2xl font-bold text-green-600">
                {aiInsights.filter((i) => i.impactScore >= 8).length}
              </div>
              <div className="text-sm text-slate-600">High Impact</div>
            </div>
            <div className="bg-white rounded-lg border border-slate-200 p-4">
              <div className="text-2xl font-bold text-blue-600">
                {aiInsights.filter((i) => i.status === "new").length}
              </div>
              <div className="text-sm text-slate-600">New This Week</div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-slate-200/60 p-6 mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <FilterIcon className="w-5 h-5 text-slate-600" />

            <h3 className="text-lg font-semibold text-slate-900">Filters</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {/* Search */}
            <div className="relative">
              <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />

              <Input
                placeholder="Search insights..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Filter */}
            <Select
              value={selectedCategory}
              onValueChange={handleCategoryChange}
            >
              <SelectTrigger>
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

            {/* Status Filter */}
            <Select value={selectedStatus} onValueChange={handleStatusChange}>
              <SelectTrigger>
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                {statuses.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status === "all"
                      ? "All Statuses"
                      : insightStatusConfig[status]?.label || status}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Impact Filter */}
            <Select value={selectedImpact} onValueChange={handleImpactChange}>
              <SelectTrigger>
                <SelectValue placeholder="Impact" />
              </SelectTrigger>
              <SelectContent>
                {impactLevels.map((impact) => (
                  <SelectItem key={impact} value={impact}>
                    {impact === "all"
                      ? "All Impact Levels"
                      : `${impact} Impact`}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Clear Filters */}
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
                setSelectedStatus("all");
                setSelectedImpact("all");
                setFilteredInsights(aiInsights);
              }}
            >
              Clear All
            </Button>
          </div>

          {/* Active Filters */}
          {(searchQuery ||
            selectedCategory !== "all" ||
            selectedStatus !== "all" ||
            selectedImpact !== "all") && (
            <div className="flex items-center space-x-2 mt-4 pt-4 border-t border-slate-200">
              <span className="text-sm text-slate-600">Active filters:</span>
              {searchQuery && (
                <Badge variant="secondary">Search: "{searchQuery}"</Badge>
              )}
              {selectedCategory !== "all" && (
                <Badge variant="secondary">Category: {selectedCategory}</Badge>
              )}
              {selectedStatus !== "all" && (
                <Badge variant="secondary">
                  Status:{" "}
                  {insightStatusConfig[selectedStatus]?.label || selectedStatus}
                </Badge>
              )}
              {selectedImpact !== "all" && (
                <Badge variant="secondary">Impact: {selectedImpact}</Badge>
              )}
            </div>
          )}
        </div>

        {/* Results Summary */}
        <div className="flex items-center justify-between mb-6">
          <div className="text-sm text-slate-600">
            Showing {filteredInsights.length} of {aiInsights.length} insights
          </div>

          <Select defaultValue="newest">
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="oldest">Oldest First</SelectItem>
              <SelectItem value="impact_high">Highest Impact</SelectItem>
              <SelectItem value="impact_low">Lowest Impact</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Insights List */}
        {filteredInsights.length > 0 ? (
          <AIInsightsList
            insights={filteredInsights}
            onViewDetail={handleViewDetail}
            onSave={handleSave}
            onShare={handleShare}
            onExport={handleExport}
          />
        ) : (
          <div className="bg-white rounded-xl border border-slate-200/60 p-12 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <SearchIcon className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              No insights found
            </h3>
            <p className="text-slate-600 mb-4">
              Try adjusting your filters or search terms to find relevant
              insights.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
                setSelectedStatus("all");
                setSelectedImpact("all");
                setFilteredInsights(aiInsights);
              }}
            >
              Clear All Filters
            </Button>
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
