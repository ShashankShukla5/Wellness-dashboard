import { ReactNode } from "react";
import SidebarNavigation from "@/ui/components/sidebar-navigation";
import GlobalSearch from "@/ui/components/global-search";
import ThemeToggle from "@/ui/components/theme-toggle";
import UserProfileDropdown from "@/ui/components/user-profile-dropdown";
import { Button } from "@/components/ui/button";
import { BellIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface DashboardLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
  className?: string;
}

export default function DashboardLayout({
  children,
  title,
  subtitle,
  actions,
  className,
}: DashboardLayoutProps) {
  return (
    <div className="flex h-screen theme-bg-app">
      {/* Sidebar */}
      <SidebarNavigation />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navigation */}
        <header className="theme-surface-card/80 backdrop-blur-sm theme-border border-b px-6 py-3 theme-shadow-sm relative z-40">
          <div className="flex items-center justify-between">
            {/* Page Title */}
            <div className="flex-1">
              {title && (
                <div>
                  <h1 className="text-2xl font-bold theme-text-primary tracking-tight">
                    {title}
                  </h1>
                  {subtitle && (
                    <p className="text-sm theme-text-secondary mt-0.5 font-medium">
                      {subtitle}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Search and Actions */}
            <div className="flex items-center space-x-3">
              {/* Global Search */}
              <div className="relative z-50">
                <GlobalSearch placeholder="Search members, services, reports..." />
              </div>

              {/* Theme Toggle */}
              <ThemeToggle />

              {/* Notifications */}
              <Button
                variant="ghost"
                size="sm"
                className="relative h-9 w-9 p-0 rounded-xl hover:theme-bg-elev-2 transition-colors theme-focus-ring"
              >
                <BellIcon className="w-5 h-5 theme-text-secondary" />

                <span className="absolute -top-1 -right-1 w-3 h-3 theme-error-bg rounded-full text-xs theme-text-primary flex items-center justify-center font-medium theme-shadow-sm">
                  3
                </span>
              </Button>

              {/* User Profile Dropdown */}
              <UserProfileDropdown />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main
          className={cn(
            "flex-1 overflow-y-auto p-6 theme-bg-app relative z-10",
            className
          )}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
