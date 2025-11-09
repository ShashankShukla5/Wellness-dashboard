import React, { useState } from "react";
import { PlusIcon, XIcon, EditIcon, TrashIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

interface UsageRule {
  id?: string;
  service: string;
  location: string;
  locationAssignment: "specific" | "any-room" | "scan-to-assign";
  usage: number;
  frequency: string;
  allowMobileScanning?: boolean;
}

interface InventoryItemUsageRulesProps {
  usageRules: UsageRule[];
  onUpdate: (rules: UsageRule[]) => void;
}

// Mock data for services and locations
const availableServices = [
  { id: "deep-tissue-massage", name: "Deep Tissue Massage", category: "spa" },
  { id: "relaxation-massage", name: "Relaxation Massage", category: "spa" },
  { id: "hot-stone-therapy", name: "Hot Stone Therapy", category: "spa" },
  { id: "facial-treatment", name: "Facial Treatment", category: "spa" },
  { id: "strength-training", name: "Strength Training", category: "fitness" },
  { id: "yoga-classes", name: "Yoga Classes", category: "fitness" },
  { id: "pilates-session", name: "Pilates Session", category: "fitness" },
  { id: "cardio-workout", name: "Cardio Workout", category: "fitness" },
  { id: "deep-clean", name: "Deep Clean", category: "maintenance" },
  {
    id: "general-maintenance",
    name: "General Maintenance",
    category: "maintenance",
  },
];

const locationAssignmentOptions = [
  {
    id: "specific",
    name: "Specific Room",
    description: "Item is assigned to a specific room during setup",
    icon: "📍",
  },
  {
    id: "any-room",
    name: "Any Room (Flexible)",
    description: "Item can be used in any appropriate room for this service",
    icon: "🏢",
  },
  {
    id: "scan-to-assign",
    name: "Scan to Assign",
    description: "Therapist scans item to assign room during service delivery",
    icon: "📱",
  },
];

const availableLocations = [
  { id: "spa-room-1", name: "Spa Room 1", type: "spa" },
  { id: "spa-room-2", name: "Spa Room 2", type: "spa" },
  { id: "spa-room-3", name: "Spa Room 3", type: "spa" },
  { id: "spa-room-4", name: "Spa Room 4", type: "spa" },
  { id: "spa-room-5", name: "Spa Room 5", type: "spa" },
  { id: "fitness-floor", name: "Fitness Floor", type: "fitness" },
  { id: "yoga-studio", name: "Yoga Studio", type: "fitness" },
  { id: "pilates-studio", name: "Pilates Studio", type: "fitness" },
  { id: "gym-floor", name: "Gym Floor", type: "fitness" },
  { id: "pool-area", name: "Pool Area", type: "aqua" },
  { id: "reception", name: "Reception Area", type: "general" },
  { id: "locker-room", name: "Locker Room", type: "general" },
];

const InventoryItemUsageRules: React.FC<InventoryItemUsageRulesProps> = ({
  usageRules,
  onUpdate,
}) => {
  const [isAddingRule, setIsAddingRule] = useState(false);
  const [editingRule, setEditingRule] = useState<UsageRule | null>(null);
  const [newRule, setNewRule] = useState<UsageRule>({
    service: "",
    location: "",
    locationAssignment: "specific",
    usage: 0,
    frequency: "per session",
    allowMobileScanning: false,
  });

  const handleAddRule = () => {
    const isValidRule =
      newRule.service &&
      newRule.usage > 0 &&
      (newRule.locationAssignment !== "specific" || newRule.location);

    if (isValidRule) {
      const ruleWithId = {
        ...newRule,
        id: `rule_${Date.now()}`,
        // Set location to appropriate value based on assignment type
        location:
          newRule.locationAssignment === "specific"
            ? newRule.location
            : newRule.locationAssignment === "any-room"
              ? "any-room"
              : "scan-to-assign",
      };
      onUpdate([...usageRules, ruleWithId]);
      setNewRule({
        service: "",
        location: "",
        locationAssignment: "specific",
        usage: 0,
        frequency: "per session",
        allowMobileScanning: false,
      });
      setIsAddingRule(false);
    }
  };

  const handleEditRule = (rule: UsageRule) => {
    setEditingRule(rule);
    const locationAssignment = getLocationAssignmentFromRule(rule);
    setNewRule({
      ...rule,
      locationAssignment,
      // If it's not a specific location, clear the location field for the form
      location: locationAssignment === "specific" ? rule.location : "",
    });
    setIsAddingRule(true);
  };

  const handleUpdateRule = () => {
    const isValidRule =
      editingRule &&
      newRule.service &&
      newRule.usage > 0 &&
      (newRule.locationAssignment !== "specific" || newRule.location);

    if (isValidRule) {
      const updatedRule = {
        ...newRule,
        id: editingRule.id,
        // Set location to appropriate value based on assignment type
        location:
          newRule.locationAssignment === "specific"
            ? newRule.location
            : newRule.locationAssignment === "any-room"
              ? "any-room"
              : "scan-to-assign",
      };
      const updatedRules = usageRules.map((rule) =>
        rule.id === editingRule.id ? updatedRule : rule
      );
      onUpdate(updatedRules);
      setEditingRule(null);
      setNewRule({
        service: "",
        location: "",
        locationAssignment: "specific",
        usage: 0,
        frequency: "per session",
        allowMobileScanning: false,
      });
      setIsAddingRule(false);
    }
  };

  const handleDeleteRule = (ruleId: string) => {
    const updatedRules = usageRules.filter((rule) => rule.id !== ruleId);
    onUpdate(updatedRules);
  };

  const getServiceName = (serviceId: string) => {
    const service = availableServices.find((s) => s.id === serviceId);
    return service ? service.name : serviceId;
  };

  const getLocationName = (locationId: string) => {
    if (locationId === "any-room") return "Any Room (Flexible)";
    if (locationId === "scan-to-assign") return "Scan to Assign";
    const location = availableLocations.find((l) => l.id === locationId);
    return location ? location.name : locationId;
  };

  const getLocationAssignmentFromRule = (rule: UsageRule) => {
    if (rule.location === "any-room") return "any-room";
    if (rule.location === "scan-to-assign") return "scan-to-assign";
    return "specific";
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Usage Rules</CardTitle>
        <CardDescription>
          Define how this item is consumed when specific services are delivered.
          Rules automatically deduct inventory when matching bookings are
          completed.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Existing Rules */}
        {usageRules.length > 0 ? (
          <div className="space-y-3">
            {usageRules.map((rule) => (
              <div
                key={rule.id}
                className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border"
              >
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <Badge variant="outline" className="text-xs">
                      {getServiceName(rule.service)}
                    </Badge>
                    <span className="text-sm text-slate-600">in</span>
                    <Badge
                      variant={
                        rule.location === "scan-to-assign"
                          ? "default"
                          : "secondary"
                      }
                      className={`text-xs ${
                        rule.location === "scan-to-assign"
                          ? "bg-indigo-100 text-indigo-700 border-indigo-200"
                          : rule.location === "any-room"
                            ? "bg-green-100 text-green-700 border-green-200"
                            : ""
                      }`}
                    >
                      {rule.location === "scan-to-assign" && "📱 "}
                      {rule.location === "any-room" && "🏢 "}
                      {getLocationName(rule.location)}
                    </Badge>
                  </div>
                  <p className="text-sm text-slate-700">
                    Uses <strong>{rule.usage}</strong> unit(s) {rule.frequency}
                    {rule.location === "scan-to-assign" && (
                      <span className="text-xs text-indigo-600 ml-2">
                        • Room assigned via mobile scan
                      </span>
                    )}
                    {rule.location === "any-room" && (
                      <span className="text-xs text-green-600 ml-2">
                        • Flexible room assignment
                      </span>
                    )}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEditRule(rule)}
                    className="h-8 w-8 p-0"
                  >
                    <EditIcon className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteRule(rule.id!)}
                    className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-slate-500">
            <p className="text-sm">No usage rules defined yet.</p>
            <p className="text-xs mt-1">
              Add rules to automatically track consumption when services are
              delivered.
            </p>
          </div>
        )}

        {/* Add Rule Button */}
        <Dialog open={isAddingRule} onOpenChange={setIsAddingRule}>
          <DialogTrigger asChild>
            <Button
              variant="outline"
              className="w-full border-dashed border-slate-300 hover:border-indigo-300 hover:bg-indigo-50"
              onClick={() => {
                setEditingRule(null);
                setNewRule({
                  service: "",
                  location: "",
                  locationAssignment: "specific",
                  usage: 0,
                  frequency: "per session",
                  allowMobileScanning: false,
                });
              }}
            >
              <PlusIcon className="w-4 h-4 mr-2" />
              Add Usage Rule
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {editingRule ? "Edit Usage Rule" : "Add Usage Rule"}
              </DialogTitle>
              <DialogDescription>
                Define when and how much of this item is consumed during service
                delivery. Choose how rooms are assigned: specific rooms,
                flexible assignment, or mobile scanning.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="service">Service / Treatment Type</Label>
                <Select
                  value={newRule.service}
                  onValueChange={(value) =>
                    setNewRule((prev) => ({ ...prev, service: value }))
                  }
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select service" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableServices.map((service) => (
                      <SelectItem key={service.id} value={service.id}>
                        {service.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Location Assignment Type */}
              <div>
                <Label htmlFor="locationAssignment">Location Assignment</Label>
                <div className="mt-2 space-y-3">
                  {locationAssignmentOptions.map((option) => (
                    <div
                      key={option.id}
                      className={`relative flex cursor-pointer rounded-lg border p-4 focus:outline-none ${
                        newRule.locationAssignment === option.id
                          ? "border-indigo-600 bg-indigo-50 ring-2 ring-indigo-600"
                          : "border-gray-300 bg-white hover:bg-gray-50"
                      }`}
                      onClick={() =>
                        setNewRule((prev) => ({
                          ...prev,
                          locationAssignment: option.id as
                            | "specific"
                            | "any-room"
                            | "scan-to-assign",
                          // Clear location if switching away from specific
                          location:
                            option.id === "specific" ? prev.location : "",
                        }))
                      }
                    >
                      <div className="flex h-5 items-center">
                        <input
                          type="radio"
                          name="locationAssignment"
                          value={option.id}
                          checked={newRule.locationAssignment === option.id}
                          onChange={() => {}}
                          className="h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-600"
                        />
                      </div>
                      <div className="ml-3 flex-1">
                        <div className="flex items-center">
                          <span className="text-lg mr-2">{option.icon}</span>
                          <span className="block text-sm font-medium text-gray-900">
                            {option.name}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          {option.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Specific Room Selection - Only show when "specific" is selected */}
              {newRule.locationAssignment === "specific" && (
                <div>
                  <Label htmlFor="location">Specific Room / Location</Label>
                  <Select
                    value={newRule.location}
                    onValueChange={(value) =>
                      setNewRule((prev) => ({ ...prev, location: value }))
                    }
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select specific room" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableLocations.map((location) => (
                        <SelectItem key={location.id} value={location.id}>
                          {location.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Scan-to-Assign Information */}
              {newRule.locationAssignment === "scan-to-assign" && (
                <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
                  <div className="flex items-start">
                    <div className="text-lg mr-3">📱</div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-indigo-900 mb-1">
                        Mobile Scanning Workflow
                      </h4>
                      <ul className="text-xs text-indigo-800 space-y-1">
                        <li>• Therapist scans item barcode using mobile app</li>
                        <li>
                          • Room is automatically assigned based on current
                          location
                        </li>
                        <li>
                          • Inventory is deducted when service is completed
                        </li>
                        <li>• Real-time tracking across all rooms</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* Any Room Information */}
              {newRule.locationAssignment === "any-room" && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-start">
                    <div className="text-lg mr-3">🏢</div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-green-900 mb-1">
                        Flexible Room Assignment
                      </h4>
                      <ul className="text-xs text-green-800 space-y-1">
                        <li>
                          • Item can be used in any appropriate room for this
                          service
                        </li>
                        <li>
                          • System tracks usage across all compatible locations
                        </li>
                        <li>• Ideal for mobile items or general supplies</li>
                        <li>
                          • Inventory deducted regardless of specific room used
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              <div>
                <Label htmlFor="usage">Usage Amount</Label>
                <Input
                  id="usage"
                  type="number"
                  step="0.1"
                  min="0"
                  value={newRule.usage}
                  onChange={(e) =>
                    setNewRule((prev) => ({
                      ...prev,
                      usage: parseFloat(e.target.value) || 0,
                    }))
                  }
                  placeholder="0.0"
                  className="mt-1"
                />

                <p className="text-xs text-slate-500 mt-1">
                  Amount consumed when this service is delivered
                </p>
              </div>

              <div>
                <Label htmlFor="frequency">Frequency</Label>
                <Select
                  value={newRule.frequency}
                  onValueChange={(value) =>
                    setNewRule((prev) => ({ ...prev, frequency: value }))
                  }
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="per session">Per Session</SelectItem>
                    <SelectItem value="per client">Per Client</SelectItem>
                    <SelectItem value="per participant">
                      Per Participant
                    </SelectItem>
                    <SelectItem value="daily">Daily</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsAddingRule(false);
                    setEditingRule(null);
                  }}
                >
                  Cancel
                </Button>
                <Button
                  onClick={editingRule ? handleUpdateRule : handleAddRule}
                  disabled={
                    !newRule.service ||
                    newRule.usage <= 0 ||
                    (newRule.locationAssignment === "specific" &&
                      !newRule.location)
                  }
                >
                  {editingRule ? "Update Rule" : "Add Rule"}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Usage Rules Explanation */}
        {usageRules.length > 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="text-sm font-medium text-blue-900 mb-2">
              How Usage Rules Work
            </h4>
            <ul className="text-xs text-blue-800 space-y-1">
              <li>
                • Rules automatically deduct inventory when matching bookings
                are completed
              </li>
              <li>
                • Multiple rules can be attached to a single item for different
                scenarios
              </li>
              <li>
                • 📍 <strong>Specific Room:</strong> Item is pre-assigned to a
                particular room
              </li>
              <li>
                • 🏢 <strong>Any Room:</strong> Item can be used flexibly across
                compatible rooms
              </li>
              <li>
                • 📱 <strong>Scan to Assign:</strong> Therapist scans item to
                assign room during service
              </li>
              <li>
                • Consumption is tracked in real-time for accurate inventory
                levels
              </li>
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default InventoryItemUsageRules;
