import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  SearchIcon,
  FilterIcon,
  SortAscIcon,
  StarIcon,
  ClockIcon,
  UserIcon,
  DollarSignIcon,
  TrendingUpIcon,
  HeartHandshakeIcon,
  DumbbellIcon,
  PartyPopperIcon,
  CalendarIcon,
  CheckIcon,
  XIcon,
} from "lucide-react";
import { services } from "@/ui/data/services-data";

interface BookingServiceSearchProps {
  onServiceSelect: (service: (typeof services)[0]) => void;
  selectedService?: (typeof services)[0];
  showFilters?: boolean;
}

type SortOption = "name" | "price" | "rating" | "popularity" | "duration";
type FilterOption = {
  category: string;
  practitioner: string;
  priceRange: string;
  duration: string;
  rating: string;
};

const sortOptions = [
  { value: "name", label: "Name A-Z" },
  { value: "price", label: "Price Low-High" },
  { value: "rating", label: "Highest Rated" },
  { value: "popularity", label: "Most Popular" },
  { value: "duration", label: "Duration" },
];

const priceRanges = [
  { value: "all", label: "All Prices" },
  { value: "0-50", label: "$0 - $50" },
  { value: "51-100", label: "$51 - $100" },
  { value: "101-200", label: "$101 - $200" },
  { value: "201+", label: "$201+" },
];

const durationRanges = [
  { value: "all", label: "Any Duration" },
  { value: "0-30", label: "Up to 30 min" },
  { value: "31-60", label: "31-60 min" },
  { value: "61-90", label: "61-90 min" },
  { value: "91+", label: "90+ min" },
];

const ratingRanges = [
  { value: "all", label: "Any Rating" },
  { value: "4.5+", label: "4.5+ Stars" },
  { value: "4.0+", label: "4.0+ Stars" },
  { value: "3.5+", label: "3.5+ Stars" },
];

const getDepartmentIcon = (category: string) => {
  switch (category) {
    case "spa":
      return <HeartHandshakeIcon className="w-4 h-4" />;

    case "fitness":
      return <DumbbellIcon className="w-4 h-4" />;

    case "events":
      return <PartyPopperIcon className="w-4 h-4" />;

    default:
      return <CalendarIcon className="w-4 h-4" />;
  }
};

const getDepartmentColor = (category: string) => {
  switch (category) {
    case "spa":
      return "text-pink-600 bg-pink-50 border-pink-200";
    case "fitness":
      return "text-blue-600 bg-blue-50 border-blue-200";
    case "events":
      return "text-purple-600 bg-purple-50 border-purple-200";
    default:
      return "text-slate-600 bg-slate-50 border-slate-200";
  }
};

const getPriceInRange = (price: number, range: string) => {
  switch (range) {
    case "0-50":
      return price <= 50;
    case "51-100":
      return price >= 51 && price <= 100;
    case "101-200":
      return price >= 101 && price <= 200;
    case "201+":
      return price >= 201;
    default:
      return true;
  }
};

const getDurationInRange = (duration: number, range: string) => {
  switch (range) {
    case "0-30":
      return duration <= 30;
    case "31-60":
      return duration >= 31 && duration <= 60;
    case "61-90":
      return duration >= 61 && duration <= 90;
    case "91+":
      return duration >= 91;
    default:
      return true;
  }
};

const getRatingInRange = (rating: number, range: string) => {
  switch (range) {
    case "4.5+":
      return rating >= 4.5;
    case "4.0+":
      return rating >= 4.0;
    case "3.5+":
      return rating >= 3.5;
    default:
      return true;
  }
};

export default function BookingServiceSearch({
  onServiceSelect,
  selectedService,
  showFilters = true,
}: BookingServiceSearchProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState<SortOption>("popularity");
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [filters, setFilters] = useState<FilterOption>({
    category: "all",
    practitioner: "all",
    priceRange: "all",
    duration: "all",
    rating: "all",
  });

  // Get unique practitioners
  const practitioners = useMemo(() => {
    const uniquePractitioners = [
      ...new Set(services.map((s) => s.practitioner)),
    ];

    return uniquePractitioners.sort();
  }, []);

  // Filter and sort services
  const filteredAndSortedServices = useMemo(() => {
    let filtered = services.filter((service) => {
      if (service.status !== "active") return false;

      // Search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch =
          service.title.toLowerCase().includes(query) ||
          service.description.toLowerCase().includes(query) ||
          service.practitioner.toLowerCase().includes(query) ||
          service.tags.some((tag) => tag.toLowerCase().includes(query));

        if (!matchesSearch) return false;
      }

      // Category filter
      if (selectedCategory !== "all" && service.category !== selectedCategory) {
        return false;
      }

      // Advanced filters
      if (
        filters.practitioner !== "all" &&
        service.practitioner !== filters.practitioner
      ) {
        return false;
      }

      if (
        !getPriceInRange(
          service.discountPrice || service.price,
          filters.priceRange
        )
      ) {
        return false;
      }

      if (!getDurationInRange(service.duration, filters.duration)) {
        return false;
      }

      if (!getRatingInRange(service.rating, filters.rating)) {
        return false;
      }

      return true;
    });

    // Sort services
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.title.localeCompare(b.title);
        case "price":
          return (a.discountPrice || a.price) - (b.discountPrice || b.price);
        case "rating":
          return b.rating - a.rating;
        case "popularity":
          return (
            (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0) ||
            b.bookingStats.thisWeek - a.bookingStats.thisWeek
          );

        case "duration":
          return a.duration - b.duration;
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchQuery, selectedCategory, sortBy, filters]);

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setFilters({
      category: "all",
      practitioner: "all",
      priceRange: "all",
      duration: "all",
      rating: "all",
    });
  };

  const activeFiltersCount =
    Object.values(filters).filter((value) => value !== "all").length +
    (searchQuery ? 1 : 0) +
    (selectedCategory !== "all" ? 1 : 0);

  return (
    <div className="space-y-6">
      {/* Search and Quick Filters */}
      <div className="space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />

          <Input
            placeholder="Search services, practitioners, or keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4"
          />

          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <XIcon className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center space-x-2">
            <Select
              value={sortBy}
              onValueChange={(value: SortOption) => setSortBy(value)}
            >
              <SelectTrigger className="w-40">
                <SortAscIcon className="w-4 h-4 mr-2" />

                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {showFilters && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
              className={
                showAdvancedFilters ? "bg-indigo-50 border-indigo-200" : ""
              }
            >
              <FilterIcon className="w-4 h-4 mr-2" />
              Filters
              {activeFiltersCount > 0 && (
                <Badge variant="secondary" className="ml-2 h-5 w-5 p-0 text-xs">
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>
          )}

          {activeFiltersCount > 0 && (
            <Button variant="ghost" size="sm" onClick={handleClearFilters}>
              Clear All
            </Button>
          )}

          <div className="text-sm text-slate-600">
            {filteredAndSortedServices.length} service
            {filteredAndSortedServices.length !== 1 ? "s" : ""} found
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
        <TabsList className="grid w-full grid-cols-4 bg-slate-100 rounded-xl p-1">
          <TabsTrigger value="all" className="rounded-lg">
            All ({services.filter((s) => s.status === "active").length})
          </TabsTrigger>
          <TabsTrigger
            value="spa"
            className="rounded-lg flex items-center space-x-1"
          >
            <HeartHandshakeIcon className="w-3 h-3" />

            <span>
              Spa (
              {
                services.filter(
                  (s) => s.category === "spa" && s.status === "active"
                ).length
              }
              )
            </span>
          </TabsTrigger>
          <TabsTrigger
            value="fitness"
            className="rounded-lg flex items-center space-x-1"
          >
            <DumbbellIcon className="w-3 h-3" />

            <span>
              Fitness (
              {
                services.filter(
                  (s) => s.category === "fitness" && s.status === "active"
                ).length
              }
              )
            </span>
          </TabsTrigger>
          <TabsTrigger
            value="events"
            className="rounded-lg flex items-center space-x-1"
          >
            <PartyPopperIcon className="w-3 h-3" />

            <span>
              Events (
              {
                services.filter(
                  (s) => s.category === "events" && s.status === "active"
                ).length
              }
              )
            </span>
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Advanced Filters */}
      {showAdvancedFilters && (
        <Card className="border-slate-200">
          <CardContent className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">
                  Practitioner
                </label>
                <Select
                  value={filters.practitioner}
                  onValueChange={(value) =>
                    setFilters((prev) => ({ ...prev, practitioner: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Practitioners</SelectItem>
                    {practitioners.map((practitioner) => (
                      <SelectItem key={practitioner} value={practitioner}>
                        {practitioner}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">
                  Price Range
                </label>
                <Select
                  value={filters.priceRange}
                  onValueChange={(value) =>
                    setFilters((prev) => ({ ...prev, priceRange: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {priceRanges.map((range) => (
                      <SelectItem key={range.value} value={range.value}>
                        {range.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">
                  Duration
                </label>
                <Select
                  value={filters.duration}
                  onValueChange={(value) =>
                    setFilters((prev) => ({ ...prev, duration: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {durationRanges.map((range) => (
                      <SelectItem key={range.value} value={range.value}>
                        {range.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">
                  Rating
                </label>
                <Select
                  value={filters.rating}
                  onValueChange={(value) =>
                    setFilters((prev) => ({ ...prev, rating: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ratingRanges.map((range) => (
                      <SelectItem key={range.value} value={range.value}>
                        {range.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
        {filteredAndSortedServices.map((service) => (
          <Card
            key={service.id}
            className={`cursor-pointer transition-all hover:shadow-md ${
              selectedService?.id === service.id
                ? `ring-2 ring-indigo-500 ${getDepartmentColor(service.category)}`
                : "hover:border-indigo-300"
            }`}
            onClick={() => onServiceSelect(service)}
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <div
                    className={`p-1 rounded ${getDepartmentColor(service.category)}`}
                  >
                    {getDepartmentIcon(service.category)}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-slate-900 text-sm leading-tight">
                      {service.title}
                    </div>
                    <div className="flex items-center space-x-2 mt-1">
                      {service.isPopular && (
                        <Badge variant="secondary" className="text-xs">
                          Popular
                        </Badge>
                      )}
                      {service.discountPrice && (
                        <Badge variant="destructive" className="text-xs">
                          Sale
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-1 text-xs text-amber-500">
                  <StarIcon className="w-3 h-3 fill-current" />

                  <span>{service.rating}</span>
                </div>
              </div>

              <p className="text-xs text-slate-600 mb-3 line-clamp-2">
                {service.description}
              </p>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-1 text-slate-500">
                      <ClockIcon className="w-3 h-3" />

                      <span>{service.duration}min</span>
                    </div>
                    <div className="flex items-center space-x-1 text-slate-500">
                      <UserIcon className="w-3 h-3" />

                      <span className="truncate max-w-16">
                        {service.practitioner.split(" ")[0]}
                      </span>
                    </div>
                  </div>
                  <div className="font-semibold text-slate-900">
                    {service.discountPrice ? (
                      <div className="flex items-center space-x-1">
                        <span className="text-red-600">
                          ${service.discountPrice}
                        </span>
                        <span className="text-slate-400 line-through text-xs">
                          ${service.price}
                        </span>
                      </div>
                    ) : (
                      <span>${service.price}</span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-1 text-slate-500">
                    <TrendingUpIcon className="w-3 h-3" />

                    <span>
                      {service.bookingStats.thisWeek} bookings this week
                    </span>
                  </div>
                  {selectedService?.id === service.id && (
                    <CheckIcon className="w-4 h-4 text-indigo-600" />
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* No Results */}
      {filteredAndSortedServices.length === 0 && (
        <div className="text-center py-12">
          <SearchIcon className="w-12 h-12 text-slate-300 mx-auto mb-4" />

          <h3 className="text-lg font-medium text-slate-900 mb-2">
            No services found
          </h3>
          <p className="text-slate-600 mb-4">
            Try adjusting your search criteria or filters
          </p>
          <Button variant="outline" onClick={handleClearFilters}>
            Clear All Filters
          </Button>
        </div>
      )}
    </div>
  );
}
