import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { HeartIcon, DumbbellIcon, SparklesIcon } from "lucide-react";

export interface Department {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  bgColor: string;
  borderColor: string;
  description: string;
}

export const departments: Department[] = [
  {
    id: "spa",
    name: "Spa",
    icon: SparklesIcon,
    color: "text-purple-700",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
    description: "Massage, facials, and spa treatments",
  },
  {
    id: "fitness",
    name: "Fitness",
    icon: DumbbellIcon,
    color: "text-blue-700",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    description: "Personal training, classes, yoga, and nutrition",
  },
];

interface SchedulerDepartmentToggleProps {
  selectedDepartment: string;
  onDepartmentChange: (departmentId: string) => void;
  appointmentCounts?: {
    [key: string]: number;
  };
  className?: string;
}

export default function SchedulerDepartmentToggle({
  selectedDepartment,
  onDepartmentChange,
  appointmentCounts = {},
  className = "",
}: SchedulerDepartmentToggleProps) {
  return (
    <div className={`flex items-center space-x-1 ${className}`}>
      {departments.map((department) => {
        const isSelected = selectedDepartment === department.id;
        const Icon = department.icon;
        const count = appointmentCounts[department.id] || 0;

        return (
          <button
            key={department.id}
            onClick={() => onDepartmentChange(department.id)}
            className={`
              relative flex items-center space-x-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 border-2
              ${
                isSelected
                  ? `${department.bgColor} ${department.color} ${department.borderColor} shadow-sm`
                  : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:border-slate-300"
              }
            `}
            title={department.description}
          >
            <Icon
              className={`w-4 h-4 ${isSelected ? department.color : "text-slate-500"}`}
            />

            <span>{department.name}</span>

            {count > 0 && (
              <Badge
                variant="secondary"
                className={`
                  ml-1 text-xs px-1.5 py-0.5 min-w-[20px] h-5 flex items-center justify-center
                  ${
                    isSelected
                      ? "bg-white/80 text-slate-700"
                      : "bg-slate-100 text-slate-600"
                  }
                `}
              >
                {count}
              </Badge>
            )}

            {/* Active indicator */}
            {isSelected && (
              <div
                className={`absolute -bottom-0.5 left-1/2 transform -translate-x-1/2 w-8 h-0.5 rounded-full ${department.color.replace("text-", "bg-")}`}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
