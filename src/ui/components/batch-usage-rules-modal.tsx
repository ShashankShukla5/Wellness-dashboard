import React, { useState } from "react";
import { AlertTriangleIcon, CheckIcon } from "lucide-react";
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface BatchUsageRulesModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedItems: string[];
  itemNames: { [key: string]: string };
  onAssign: (rule: UsageRule, mode: "append" | "overwrite") => void;
}

interface UsageRule {
  service: string;
  location: string;
  usage: number;
  frequency: string;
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

const availableLocations = [
  { id: "spa-room-1", name: "Spa Room 1", type: "spa" },
  { id: "spa-room-2", name: "Spa Room 2", type: "spa" },
  { id: "spa-room-3", name: "Spa Room 3", type: "spa" },
  { id: "any-spa-room", name: "Any Spa Room", type: "spa" },
  { id: "fitness-floor", name: "Fitness Floor", type: "fitness" },
  { id: "yoga-studio", name: "Yoga Studio", type: "fitness" },
  { id: "pilates-studio", name: "Pilates Studio", type: "fitness" },
  { id: "gym-floor", name: "Gym Floor", type: "fitness" },
  { id: "all-locations", name: "All Locations", type: "general" },
];

const BatchUsageRulesModal: React.FC<BatchUsageRulesModalProps> = ({
  isOpen,
  onClose,
  selectedItems,
  itemNames,
  onAssign,
}) => {
  const [rule, setRule] = useState<UsageRule>({
    service: "",
    location: "",
    usage: 0,
    frequency: "per session",
  });
  const [assignmentMode, setAssignmentMode] = useState<"append" | "overwrite">(
    "append"
  );
  const [isAssigning, setIsAssigning] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleAssign = async () => {
    if (!rule.service || !rule.location || rule.usage <= 0) return;

    setIsAssigning(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    onAssign(rule, assignmentMode);
    setIsAssigning(false);
    setShowConfirmation(true);

    // Auto-close after showing confirmation
    setTimeout(() => {
      setShowConfirmation(false);
      onClose();
      // Reset form
      setRule({
        service: "",
        location: "",
        usage: 0,
        frequency: "per session",
      });
      setAssignmentMode("append");
    }, 2000);
  };

  const getServiceName = (serviceId: string) => {
    const service = availableServices.find((s) => s.id === serviceId);
    return service ? service.name : serviceId;
  };

  const getLocationName = (locationId: string) => {
    const location = availableLocations.find((l) => l.id === locationId);
    return location ? location.name : locationId;
  };

  const isFormValid = rule.service && rule.location && rule.usage > 0;

  if (showConfirmation) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-md">
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckIcon className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Usage Rules Applied Successfully
            </h3>
            <p className="text-sm text-slate-600">
              The usage rule has been{" "}
              {assignmentMode === "append" ? "added to" : "applied to"}{" "}
              {selectedItems.length} item{selectedItems.length !== 1 ? "s" : ""}
              .
            </p>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Batch Assign Usage Rules</DialogTitle>
          <DialogDescription>
            Apply the same usage rule to multiple inventory items at once.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Selected Items Summary */}
          <div className="bg-slate-50 rounded-lg p-4">
            <h4 className="text-sm font-medium text-slate-900 mb-2">
              Selected Items ({selectedItems.length})
            </h4>
            <div className="flex flex-wrap gap-1 max-h-20 overflow-y-auto">
              {selectedItems.slice(0, 5).map((itemId) => (
                <Badge key={itemId} variant="secondary" className="text-xs">
                  {itemNames[itemId] || itemId}
                </Badge>
              ))}
              {selectedItems.length > 5 && (
                <Badge variant="secondary" className="text-xs">
                  +{selectedItems.length - 5} more
                </Badge>
              )}
            </div>
          </div>

          {/* Usage Rule Form */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="batch-service">Service / Treatment Type</Label>
              <Select
                value={rule.service}
                onValueChange={(value) =>
                  setRule((prev) => ({ ...prev, service: value }))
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

            <div>
              <Label htmlFor="batch-location">Room / Location</Label>
              <Select
                value={rule.location}
                onValueChange={(value) =>
                  setRule((prev) => ({ ...prev, location: value }))
                }
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select location" />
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

            <div>
              <Label htmlFor="batch-usage">Usage Amount</Label>
              <Input
                id="batch-usage"
                type="number"
                step="0.1"
                min="0"
                value={rule.usage}
                onChange={(e) =>
                  setRule((prev) => ({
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
              <Label htmlFor="batch-frequency">Frequency</Label>
              <Select
                value={rule.frequency}
                onValueChange={(value) =>
                  setRule((prev) => ({ ...prev, frequency: value }))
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
          </div>

          {/* Assignment Mode */}
          <div className="space-y-3">
            <Label>Assignment Mode</Label>
            <RadioGroup
              value={assignmentMode}
              onValueChange={(value: "append" | "overwrite") =>
                setAssignmentMode(value)
              }
              className="space-y-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="append" id="append" />

                <Label htmlFor="append" className="text-sm">
                  <strong>Append</strong> - Add this rule to existing rules
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="overwrite" id="overwrite" />

                <Label htmlFor="overwrite" className="text-sm">
                  <strong>Overwrite</strong> - Replace all existing rules with
                  this rule
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Warning for overwrite mode */}
          {assignmentMode === "overwrite" && (
            <Alert>
              <AlertTriangleIcon className="h-4 w-4" />

              <AlertDescription className="text-sm">
                This will remove all existing usage rules from the selected
                items and replace them with this new rule.
              </AlertDescription>
            </Alert>
          )}

          {/* Rule Preview */}
          {isFormValid && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="text-sm font-medium text-blue-900 mb-2">
                Rule Preview
              </h4>
              <div className="flex items-center space-x-2 text-sm text-blue-800">
                <Badge variant="outline" className="text-xs">
                  {getServiceName(rule.service)}
                </Badge>
                <span>in</span>
                <Badge variant="secondary" className="text-xs">
                  {getLocationName(rule.location)}
                </Badge>
                <span>uses</span>
                <strong>{rule.usage}</strong>
                <span>unit(s) {rule.frequency}</span>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end space-x-2 pt-4">
            <Button variant="outline" onClick={onClose} disabled={isAssigning}>
              Cancel
            </Button>
            <Button
              onClick={handleAssign}
              disabled={!isFormValid || isAssigning}
            >
              {isAssigning
                ? "Assigning..."
                : `Assign to ${selectedItems.length} Item${selectedItems.length !== 1 ? "s" : ""}`}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BatchUsageRulesModal;
