import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import ServicesMetrics from "@/ui/components/services-metrics";
import ServicesNavigation from "@/ui/components/services-navigation";
import ServicesSearchFilter from "@/ui/components/services-search-filter";
import ServiceCard from "@/ui/components/service-card";
import ServicesTable from "@/ui/components/services-table";
import {
  servicesMetrics,
  serviceCategories,
  services,
  getServicesByCategory,
  searchServices,
} from "@/ui/data/services-data";

export default function Services() {
  const [activeTab, setActiveTab] = useState("spa");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sortBy, setSortBy] = useState("name");
  const [showAllServices, setShowAllServices] = useState(false);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Filter and search services
  const filteredServices = useMemo(() => {
    let result = services;

    // Filter by active tab
    if (activeTab !== "all") {
      result = result.filter((service) => service.category === activeTab);
    }

    // Filter by selected categories (if any)
    if (selectedCategories.length > 0) {
      result = result.filter((service) =>
        selectedCategories.includes(service.category)
      );
    }

    // Filter by search query
    if (searchQuery) {
      const lowercaseQuery = searchQuery.toLowerCase();
      result = result.filter(
        (service) =>
          service.title.toLowerCase().includes(lowercaseQuery) ||
          service.description.toLowerCase().includes(lowercaseQuery) ||
          service.tags.some((tag) =>
            tag.toLowerCase().includes(lowercaseQuery)
          ) ||
          service.practitioner.toLowerCase().includes(lowercaseQuery)
      );
    }

    // Sort services
    result.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.title.localeCompare(b.title);
        case "price":
          return (a.discountPrice || a.price) - (b.discountPrice || b.price);
        case "rating":
          return b.rating - a.rating;
        case "bookings":
          return b.bookingStats.thisWeek - a.bookingStats.thisWeek;
        case "revenue":
          return b.revenue.thisMonth - a.revenue.thisMonth;
        default:
          return 0;
      }
    });

    // Prioritize favorites and popular services
    return result.sort((a, b) => {
      if (a.isFavorite && !b.isFavorite) return -1;
      if (!a.isFavorite && b.isFavorite) return 1;
      if (a.isPopular && !b.isPopular) return -1;
      if (!a.isPopular && b.isPopular) return 1;
      return 0;
    });
  }, [activeTab, selectedCategories, searchQuery, sortBy]);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setSelectedCategories([]);
    setSearchQuery("");
  };

  const handleServiceSelect = (serviceId: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleBulkAction = (action: string) => {
    console.log("Bulk action:", action, "for services:", selectedServices);
    // Here you would implement the actual bulk actions
    setSelectedServices([]);
  };

  const handleClearSelection = () => {
    setSelectedServices([]);
  };

  const handleAddService = (serviceData: any) => {
    console.log("Add service:", serviceData);
  };

  const handleEditService = (serviceId: string) => {
    console.log("Edit service:", serviceId);
  };

  const handleDuplicateService = (serviceId: string) => {
    console.log("Duplicate service:", serviceId);
  };

  const handleToggleServiceStatus = (serviceId: string) => {
    console.log("Toggle status for service:", serviceId);
  };

  const handleToggleFavorite = (serviceId: string) => {
    console.log("Toggle favorite for service:", serviceId);
  };

  const handleViewMoreServices = () => {
    setShowAllServices(true);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Services Navigation */}
      <ServicesNavigation
        activeTab={activeTab}
        onTabChange={handleTabChange}
        onAddService={handleAddService}
        isSticky={true}
      />

      <div className="max-w-7xl mx-auto px-6 py-6 space-y-5">
        {/* Metrics Section */}
        <ServicesMetrics metrics={servicesMetrics} isLoading={isLoading} />

        {/* Search and Filters */}
        <ServicesSearchFilter
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategories={selectedCategories}
          onCategoryChange={setSelectedCategories}
          categories={serviceCategories}
          selectedServices={selectedServices}
          onBulkAction={handleBulkAction}
          onClearSelection={handleClearSelection}
          totalResults={filteredServices.length}
        />

        {/* Results Count */}
        <div className="flex items-center justify-end">
          <div className="text-sm text-slate-600">
            {filteredServices.length} of {services.length} services
          </div>
        </div>

        {/* Services Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-xl border border-slate-200 p-6 animate-pulse"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="h-6 bg-slate-200 rounded w-3/4 mb-3"></div>
                    <div className="h-8 bg-slate-200 rounded w-1/3 mb-3"></div>
                    <div className="h-4 bg-slate-200 rounded w-full mb-4"></div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-16 bg-slate-200 rounded-lg"></div>
                  <div className="h-16 bg-slate-200 rounded-lg"></div>
                  <div className="h-16 bg-slate-200 rounded-lg"></div>
                  <div className="h-16 bg-slate-200 rounded-lg"></div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredServices.length > 0 ? (
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            style={{
              animation: "fadeIn 0.6s ease-out",
            }}
          >
            {filteredServices.map((service, index) => (
              <div
                key={service.id}
                style={{
                  animation: `slideInUp 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                <ServiceCard
                  service={service}
                  isSelected={selectedServices.includes(service.id)}
                  onSelect={handleServiceSelect}
                  onEdit={handleEditService}
                  onToggleFavorite={handleToggleFavorite}
                  showBulkSelect={selectedServices.length > 0}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl text-slate-400">⚡</span>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              No services found
            </h3>
            <p className="text-slate-600 mb-6">
              {searchQuery
                ? `No services match "${searchQuery}". Try adjusting your search or filters.`
                : "No services available in this category."}
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategories([]);
              }}
              className="text-indigo-600 hover:text-indigo-700 font-medium"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Services Table */}
        {!isLoading && filteredServices.length > 0 && (
          <div className="mt-8">
            <ServicesTable
              services={filteredServices}
              onEdit={handleEditService}
              onDuplicate={handleDuplicateService}
              onToggleStatus={handleToggleServiceStatus}
              onDelete={(serviceId) =>
                console.log("Delete service:", serviceId)
              }
              onConfigure={(serviceId) =>
                console.log("Configure service:", serviceId)
              }
              onViewDetails={(serviceId) =>
                console.log("View details:", serviceId)
              }
              maxItems={showAllServices ? undefined : 10}
              onViewMore={showAllServices ? undefined : handleViewMoreServices}
            />
          </div>
        )}
      </div>

      <style jsx>
        {`
          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }

          @keyframes slideInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </div>
  );
}
