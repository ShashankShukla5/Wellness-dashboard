import {
  SearchIcon,
  FilterIcon,
  ClockIcon,
  UserIcon,
  StarIcon,
  ArrowRightIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { services } from "@/ui/data/services-data";
import {
  getDepartmentColor,
  getDepartmentIcon,
} from "@/ui/data/booking-utils";

interface ServiceSearchStepProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  handleServiceSelect: (service: any) => void;
}

export default function ServiceSearchStep({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  handleServiceSelect,
}: ServiceSearchStepProps) {
  // Filter services based on search and category
  const filteredServices = services.filter((service) => {
    const matchesSearch =
      searchQuery === "" ||
      service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.practitioner.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      );

    const matchesCategory =
      selectedCategory === "all" || service.category === selectedCategory;

    return matchesSearch && matchesCategory && service.status === "active";
  });

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />

          <Input
            placeholder="Search treatments, classes, or keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-full md:w-48">
            <FilterIcon className="w-4 h-4 mr-2" />

            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="spa">Spa Services</SelectItem>
            <SelectItem value="fitness">Fitness Classes</SelectItem>
            <SelectItem value="events">Events & Programs</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Service Results List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-medium text-slate-900">
            Available Services ({filteredServices.length})
          </h3>
        </div>

        <div className="space-y-2 max-h-96 overflow-y-auto">
          {filteredServices.map((service) => (
            <Card
              key={service.id}
              className="cursor-pointer transition-all hover:shadow-md hover:border-indigo-300"
              onClick={() => handleServiceSelect(service)}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`p-2 rounded ${getDepartmentColor(
                        service.category
                      )}`}
                    >
                      {getDepartmentIcon(service.category)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-medium text-slate-900">
                          {service.title}
                        </h4>
                        {service.isPopular && (
                          <Badge variant="secondary" className="text-xs">
                            Popular
                          </Badge>
                        )}
                        <div className="flex items-center space-x-1 text-xs text-amber-500">
                          <StarIcon className="w-3 h-3 fill-current" />

                          <span>{service.rating}</span>
                        </div>
                      </div>
                      <p className="text-sm text-slate-600 mb-2">
                        {service.description}
                      </p>
                      <div className="flex items-center space-x-4 text-xs text-slate-500">
                        <div className="flex items-center space-x-1">
                          <ClockIcon className="w-3 h-3" />

                          <span>{service.duration}min</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <UserIcon className="w-3 h-3" />

                          <span>{service.practitioner}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-slate-900">
                      <span>${service.discountPrice || service.price}</span>
                    </div>
                    <ArrowRightIcon className="w-4 h-4 text-slate-400 ml-auto mt-1" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="text-center py-12">
            <SearchIcon className="w-12 h-12 text-slate-300 mx-auto mb-4" />

            <h3 className="text-lg font-medium text-slate-900 mb-2">
              No services found
            </h3>
            <p className="text-slate-600">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
