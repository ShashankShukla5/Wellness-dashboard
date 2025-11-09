import { Link, useLocation } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { BarChart3Icon, FileTextIcon, BrainIcon } from "lucide-react";

interface InsightsNavigationProps {
  className?: string;
}

const navigationItems = [
  {
    id: "insights",
    label: "Insights",
    href: "/insights",
    icon: BarChart3Icon,
    description: "Main dashboard view",
    count: null,
  },
  {
    id: "reports",
    label: "Reports",
    href: "/insights/reports",
    icon: FileTextIcon,
    description: "Detailed reports",
    count: 12,
  },
  {
    id: "ai-insights",
    label: "AI Insights",
    href: "/insights/ai-insights",
    icon: BrainIcon,
    description: "AI-generated insights",
    count: 4,
  },
];

export default function InsightsNavigation({
  className = "",
}: InsightsNavigationProps) {
  const location = useLocation();

  const isActive = (href: string) => {
    if (href === "/insights") {
      return location.pathname === "/insights";
    }
    return location.pathname.startsWith(href);
  };

  return (
    <div className={`bg-white border-b border-slate-200/60 ${className}`}>
      <div className="max-w-7xl mx-auto px-6">
        <nav className="flex space-x-8" aria-label="Insights navigation">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.id}
                to={item.href}
                className={`flex items-center space-x-2 py-4 border-b-2 transition-all duration-200 ${
                  active
                    ? "border-indigo-600 text-indigo-600"
                    : "border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300"
                }`}
              >
                <Icon className="w-4 h-4" />

                <span className="font-medium">{item.label}</span>
                {item.count && (
                  <Badge
                    variant={active ? "default" : "secondary"}
                    className="ml-1 text-xs"
                  >
                    {item.count}
                  </Badge>
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
