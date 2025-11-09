import { UserPlusIcon, CalendarIcon, CreditCardIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuickAction {
  id: string;
  title: string;
  description: string;
  icon: string;
  action: string;
  isPrimary: boolean;
}

interface FrontDeskQuickActionsProps {
  actions: QuickAction[];
  onActionClick?: (action: string) => void;
  isActionLoading?: string | null;
  className?: string;
}

const iconMap = {
  UserPlusIcon,
  CalendarIcon,
  CreditCardIcon,
};

export default function FrontDeskQuickActions({
  actions,
  onActionClick,
  isActionLoading,
  className,
}: FrontDeskQuickActionsProps) {
  const handleActionClick = (action: string) => {
    if (onActionClick) {
      onActionClick(action);
    }
  };

  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900">Quick Actions</h3>
        <div className="text-sm text-slate-500">Execute fast operations</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {actions.map((action, index) => {
          const IconComponent = iconMap[action.icon as keyof typeof iconMap];
          const isLoading = isActionLoading === action.action;
          const isDisabled = isActionLoading !== null;

          return (
            <button
              key={action.id}
              onClick={() => !isDisabled && handleActionClick(action.action)}
              disabled={isDisabled}
              aria-label={action.title}
              className={cn(
                "h-auto p-6 flex items-start text-left space-x-4 w-full",
                "bg-white border border-slate-200/60 rounded-xl",
                "transition-all duration-150 ease-out",
                "animate-in slide-in-from-bottom-4 fade-in",
                "group focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2",
                isDisabled
                  ? "opacity-60 cursor-not-allowed"
                  : "hover:bg-slate-50 hover:border-slate-300/60 hover:shadow-sm cursor-pointer",
                isLoading && "bg-indigo-50 border-indigo-200"
              )}
              style={{
                animationDelay: `${index * 100}ms`,
                animationDuration: "500ms",
                animationFillMode: "both",
              }}
            >
              {IconComponent && (
                <div
                  className={cn(
                    "p-2 rounded-lg transition-colors",
                    isLoading
                      ? "bg-indigo-100"
                      : "bg-slate-100 group-hover:bg-slate-200"
                  )}
                >
                  <IconComponent
                    className={cn(
                      "w-5 h-5 transition-colors",
                      isLoading ? "text-indigo-600" : "text-slate-600"
                    )}
                  />
                </div>
              )}

              <div className="flex-1">
                <h4 className="font-bold text-slate-900 text-base mb-1">
                  {action.title}
                  {isLoading && (
                    <span className="ml-2 inline-block w-4 h-4">
                      <svg
                        className="animate-spin text-indigo-600"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />

                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                    </span>
                  )}
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {isLoading ? "Loading..." : action.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
