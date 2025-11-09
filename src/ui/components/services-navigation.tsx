import { useState } from "react";
import { Link } from "react-router-dom";
import {
  PlusIcon,
  SparklesIcon,
  DumbbellIcon,
  CalendarIcon,
  MoreHorizontalIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ServicesNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onAddService: (serviceData: any) => void;
  isSticky?: boolean;
}

const tabs = [
  {
    id: "spa",
    label: "Spa",
    icon: SparklesIcon,
    count: 18,
  },
  {
    id: "fitness",
    label: "Fitness",
    icon: DumbbellIcon,
    count: 15,
  },
  {
    id: "events",
    label: "Events",
    icon: CalendarIcon,
    count: 8,
  },
  {
    id: "other",
    label: "Other",
    icon: MoreHorizontalIcon,
    count: 6,
  },
];

export default function ServicesNavigation({
  activeTab,
  onTabChange,
  onAddService,
  isSticky = true,
}: ServicesNavigationProps) {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newServiceData, setNewServiceData] = useState({
    title: "",
    category: "",
    description: "",
    price: "",
    duration: "",
    practitioner: "",
    capacity: "",
    roomRequired: "",
  });

  const handleTabClick = (tabId: string) => {
    onTabChange(tabId);
  };

  const handleAddService = () => {
    onAddService(newServiceData);
    setIsAddDialogOpen(false);
    setNewServiceData({
      title: "",
      category: "",
      description: "",
      price: "",
      duration: "",
      practitioner: "",
      capacity: "",
      roomRequired: "",
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setNewServiceData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div
      className={`bg-white border-b border-slate-200/60 ${isSticky ? "sticky top-0 z-40" : ""}`}
    >
      <div className="px-6 py-3">
        {/* Secondary Stats Row */}
        <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
          <div className="flex items-center space-x-4">
            <span>Active: {tabs.find((t) => t.id === activeTab)?.count}</span>
            <span>•</span>
            <span>Avg Rating: 4.7</span>
            <span>•</span>
            <span>Total Revenue: $45.2K</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          {/* Navigation Tabs */}
          <div className="flex items-center space-x-0">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={`relative flex items-center space-x-2 px-3 py-2 font-medium text-sm transition-all duration-200 border-b-2 ${
                    isActive
                      ? "text-indigo-700 border-indigo-600"
                      : "text-slate-600 hover:text-slate-900 border-transparent hover:border-slate-300"
                  }`}
                >
                  <Icon className="w-4 h-4" />

                  <span>{tab.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-xs font-medium ${
                      isActive
                        ? "bg-indigo-100 text-indigo-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Add Service Button */}
          <Link to="/services/new">
            <Button
              size="sm"
              className="bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700 shadow-sm rounded-lg font-medium h-8 px-3 text-xs"
            >
              <PlusIcon className="w-3 h-3 mr-1" />
              Add Service
            </Button>
          </Link>

          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild className="hidden">
              <Button
                size="sm"
                className="bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700 shadow-sm rounded-lg font-medium h-8 px-3 text-xs"
              >
                <PlusIcon className="w-3 h-3 mr-1" />
                Add Service
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Service</DialogTitle>
                <DialogDescription>
                  Create a new service that can be booked by members. This will
                  integrate with your existing booking and payment
                  infrastructure.
                </DialogDescription>
              </DialogHeader>

              <div className="grid gap-6 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Service Title</Label>
                    <Input
                      id="title"
                      placeholder="e.g., Deep Tissue Massage"
                      value={newServiceData.title}
                      onChange={(e) =>
                        handleInputChange("title", e.target.value)
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select
                      value={newServiceData.category}
                      onValueChange={(value) =>
                        handleInputChange("category", value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="spa">Spa</SelectItem>
                        <SelectItem value="fitness">Fitness</SelectItem>
                        <SelectItem value="events">Events</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe the service and its benefits..."
                    value={newServiceData.description}
                    onChange={(e) =>
                      handleInputChange("description", e.target.value)
                    }
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="price">Price ($)</Label>
                    <Input
                      id="price"
                      type="number"
                      placeholder="85"
                      value={newServiceData.price}
                      onChange={(e) =>
                        handleInputChange("price", e.target.value)
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration (min)</Label>
                    <Input
                      id="duration"
                      type="number"
                      placeholder="60"
                      value={newServiceData.duration}
                      onChange={(e) =>
                        handleInputChange("duration", e.target.value)
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="capacity">Capacity</Label>
                    <Input
                      id="capacity"
                      type="number"
                      placeholder="1"
                      value={newServiceData.capacity}
                      onChange={(e) =>
                        handleInputChange("capacity", e.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="practitioner">Practitioner</Label>
                    <Input
                      id="practitioner"
                      placeholder="e.g., John Smith"
                      value={newServiceData.practitioner}
                      onChange={(e) =>
                        handleInputChange("practitioner", e.target.value)
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="roomRequired">Room Required</Label>
                    <Input
                      id="roomRequired"
                      placeholder="e.g., Treatment Room A"
                      value={newServiceData.roomRequired}
                      onChange={(e) =>
                        handleInputChange("roomRequired", e.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="bg-slate-50 rounded-lg p-4">
                  <h4 className="font-medium text-slate-900 mb-2">
                    Integration Features
                  </h4>
                  <ul className="text-sm text-slate-600 space-y-1">
                    <li>• Automatic calendar integration for booking slots</li>
                    <li>• Payment processing through existing POS system</li>
                    <li>• Member notification and reminder system</li>
                    <li>• Analytics and reporting dashboard</li>
                    <li>• Staff scheduling and resource management</li>
                  </ul>
                </div>
              </div>

              <div className="flex justify-end space-x-3">
                <Button
                  variant="outline"
                  onClick={() => setIsAddDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleAddService}
                  className="bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700"
                  disabled={!newServiceData.title || !newServiceData.category}
                >
                  Create Service
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}
