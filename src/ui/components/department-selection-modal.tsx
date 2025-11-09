import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  FlowerIcon,
  DumbbellIcon,
  CalendarIcon,
  UsersIcon,
  BuildingIcon,
  SparklesIcon,
} from "lucide-react";

interface DepartmentSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectDepartment: (department: string) => void;
}

const departments = [
  {
    id: "spa",
    name: "Spa Operations",
    description: "Treatment bookings, therapist utilization, retail sales",
    icon: FlowerIcon,
    color: "from-pink-500 to-rose-500",
    bgColor: "bg-pink-50",
    textColor: "text-pink-700",
  },
  {
    id: "fitness",
    name: "Fitness Operations",
    description: "Class attendance, equipment usage, trainer performance",
    icon: DumbbellIcon,
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-50",
    textColor: "text-blue-700",
  },
  {
    id: "events",
    name: "Events & Programs",
    description: "Event attendance, revenue per event, member satisfaction",
    icon: CalendarIcon,
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-50",
    textColor: "text-green-700",
  },
  {
    id: "memberships",
    name: "Membership Operations",
    description: "Retention rates, new acquisitions, upgrade conversions",
    icon: UsersIcon,
    color: "from-purple-500 to-violet-500",
    bgColor: "bg-purple-50",
    textColor: "text-purple-700",
  },
  {
    id: "all",
    name: "Overall Operations",
    description: "Cross-department insights and facility-wide metrics",
    icon: BuildingIcon,
    color: "from-indigo-500 to-purple-500",
    bgColor: "bg-indigo-50",
    textColor: "text-indigo-700",
  },
];

export default function DepartmentSelectionModal({
  isOpen,
  onClose,
  onSelectDepartment,
}: DepartmentSelectionModalProps) {
  const handleDepartmentSelect = (departmentId: string) => {
    onSelectDepartment(departmentId);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl">
        <DialogHeader className="text-center pb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <SparklesIcon className="w-8 h-8 text-white" />
          </div>
          <DialogTitle className="text-2xl font-semibold">
            Generate Your Report Journey
          </DialogTitle>
          <DialogDescription className="text-lg text-slate-600 max-w-2xl mx-auto">
            Choose your department to get a personalized, Spotify Wrapped-style
            report of your performance, successes, and improvement
            opportunities.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-6">
          {departments.map((dept) => {
            const IconComponent = dept.icon;
            return (
              <Button
                key={dept.id}
                variant="outline"
                onClick={() => handleDepartmentSelect(dept.id)}
                className="h-auto p-6 text-left justify-start hover:shadow-lg transition-all duration-200 group"
              >
                <div className="flex items-start space-x-4 w-full">
                  <div
                    className={`w-12 h-12 ${dept.bgColor} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}
                  >
                    <IconComponent className={`w-6 h-6 ${dept.textColor}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-slate-900 mb-1">
                      {dept.name}
                    </div>
                    <div className="text-sm text-slate-600 leading-relaxed">
                      {dept.description}
                    </div>
                  </div>
                </div>
              </Button>
            );
          })}
        </div>

        <div className="border-t pt-6">
          <div className="bg-slate-50 rounded-lg p-4">
            <h3 className="font-medium text-slate-900 mb-2">
              What you'll get:
            </h3>
            <ul className="text-sm text-slate-600 space-y-1">
              <li>
                • 6-screen journey highlighting your key performance areas
              </li>
              <li>
                • Success stories with actionable recommendations to continue
                momentum
              </li>
              <li>
                • Improvement opportunities with specific steps to enhance
                performance
              </li>
              <li>• Priority action items for the next period</li>
              <li>• Exportable full report for sharing and planning</li>
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
