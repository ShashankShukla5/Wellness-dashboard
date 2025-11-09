import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  HomeIcon,
  CalendarIcon,
  UsersIcon,
  WrenchIcon,
  ShoppingCartIcon,
  PackageIcon,
  CreditCardIcon,
  BarChartIcon,
  SettingsIcon,
  MenuIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  UserCheckIcon,
  ClipboardListIcon,
  GlobeIcon,
  SmartphoneIcon,
  MonitorIcon,
  PaletteIcon,
  FileTextIcon,
  SlidersIcon,
  PlugIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface NavigationItem {
  id: string;
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
  subItems?: {
    id: string;
    label: string;
    href: string;
  }[];
}

interface ChannelItem {
  id: string;
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  status?: "active" | "inactive" | "draft";
  subItems?: {
    id: string;
    label: string;
    href: string;
  }[];
}

interface SidebarNavigationProps {
  className?: string;
}

const channelItems: ChannelItem[] = [
  {
    id: "mobile-app",
    label: "Mobile App",
    href: "/channels/mobile-app",
    icon: SmartphoneIcon,
    status: "active",
    subItems: [
      {
        id: "app-themes",
        label: "Themes",
        href: "/channels/mobile-app/themes",
      },
      {
        id: "app-design",
        label: "App Design",
        href: "/channels/mobile-app/design",
      },
      {
        id: "push-notifications",
        label: "Push Notifications",
        href: "/channels/mobile-app/notifications",
      },
      {
        id: "app-settings",
        label: "Settings",
        href: "/channels/mobile-app/settings",
      },
    ],
  },
  {
    id: "website",
    label: "Website",
    href: "/channels/website",
    icon: MonitorIcon,
    status: "active",
    subItems: [
      {
        id: "website-design",
        label: "Design",
        href: "/channels/website/design",
      },
      { id: "seo", label: "SEO", href: "/channels/website/seo" },
      {
        id: "analytics",
        label: "Analytics",
        href: "/channels/website/analytics",
      },
    ],
  },
  {
    id: "custom-channel",
    label: "Custom Channel",
    href: "/channels/custom-channel",
    icon: PlugIcon,
    status: "inactive",
    subItems: [
      {
        id: "api-configuration",
        label: "API Configuration",
        href: "/channels/custom-channel/api",
      },
      {
        id: "data-sync",
        label: "Data Sync Settings",
        href: "/channels/custom-channel/sync",
      },
      {
        id: "action-mapping",
        label: "Action Mapping",
        href: "/channels/custom-channel/mapping",
      },
      {
        id: "integration-logs",
        label: "Integration Logs",
        href: "/channels/custom-channel/logs",
      },
    ],
  },
];

const navigationItems: NavigationItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/",
    icon: HomeIcon,
  },
  {
    id: "front-desk",
    label: "Front Desk",
    href: "/front-desk",
    icon: UserCheckIcon,
    subItems: [
      { id: "scheduler", label: "Scheduler", href: "/front-desk/scheduler" },
      { id: "today", label: "Point of Sale", href: "/front-desk/today" },
    ],
  },
  {
    id: "bookings",
    label: "Bookings",
    href: "/bookings",
    icon: CalendarIcon,
    badge: 12,
  },
  {
    id: "members",
    label: "Members",
    href: "/members",
    icon: UsersIcon,
  },
  {
    id: "services",
    label: "Services",
    href: "/services",
    icon: WrenchIcon,
  },
  {
    id: "retail",
    label: "Retail",
    href: "/retail",
    icon: ShoppingCartIcon,
  },
  {
    id: "inventory",
    label: "Inventory",
    href: "/inventory",
    icon: PackageIcon,
  },
  {
    id: "finance",
    label: "Finance",
    href: "/finance",
    icon: CreditCardIcon,
  },
  {
    id: "insights",
    label: "Insights",
    href: "/insights",
    icon: BarChartIcon,
    subItems: [
      { id: "reports", label: "Reports", href: "/insights/reports" },
      {
        id: "ai-insights",
        label: "AI Insights",
        href: "/insights/ai-insights",
      },
    ],
  },
  {
    id: "settings",
    label: "Settings",
    href: "/settings",
    icon: SettingsIcon,
  },
];

export default function SidebarNavigation({
  className,
}: SidebarNavigationProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const location = useLocation();

  // Load expanded state from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("sidebar-expanded-items");
    if (stored) {
      try {
        setExpandedItems(JSON.parse(stored));
      } catch (e) {
        // Ignore invalid JSON
      }
    }
  }, []);

  // Save expanded state to localStorage
  useEffect(() => {
    localStorage.setItem(
      "sidebar-expanded-items",
      JSON.stringify(expandedItems)
    );
  }, [expandedItems]);

  // Auto-expand parent items based on current route
  useEffect(() => {
    const currentPath = location.pathname;
    const itemsToExpand: string[] = [];

    navigationItems.forEach((item) => {
      if (item.subItems) {
        const hasActiveSubItem = item.subItems.some(
          (subItem) => currentPath === subItem.href
        );
        if (hasActiveSubItem || currentPath.startsWith(item.href)) {
          itemsToExpand.push(item.id);
        }
      }
    });

    channelItems.forEach((item) => {
      if (item.subItems) {
        const hasActiveSubItem = item.subItems.some(
          (subItem) => currentPath === subItem.href
        );
        if (hasActiveSubItem || currentPath.startsWith(item.href)) {
          itemsToExpand.push(item.id);
        }
      }
    });

    setExpandedItems((prev) => {
      const combined = [...new Set([...prev, ...itemsToExpand])];
      return combined;
    });
  }, [location.pathname]);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
    if (!isCollapsed) {
      setExpandedItems([]);
    }
  };

  const toggleExpanded = (itemId: string, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (isCollapsed) return;

    setExpandedItems((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId]
    );
  };

  // Keyboard navigation handler
  const handleKeyDown = (
    e: React.KeyboardEvent,
    itemId: string,
    hasSubItems: boolean
  ) => {
    if (
      e.key === "ArrowRight" &&
      hasSubItems &&
      !expandedItems.includes(itemId)
    ) {
      e.preventDefault();
      toggleExpanded(itemId);
    } else if (
      e.key === "ArrowLeft" &&
      hasSubItems &&
      expandedItems.includes(itemId)
    ) {
      e.preventDefault();
      toggleExpanded(itemId);
    }
  };

  const isActive = (href: string) => {
    if (href === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(href);
  };

  const isSubItemActive = (href: string) => {
    return location.pathname === href;
  };

  return (
    <div
      className={cn(
        "bg-[var(--surface-card)] border-r border-[var(--border)] flex flex-col transition-all duration-300 ease-in-out shadow-sm",
        isCollapsed ? "w-16" : "w-60",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-5 border-b border-[var(--border)]">
        {!isCollapsed && (
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 bg-gradient-to-br from-indigo-900 to-indigo-800 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-base">N</span>
            </div>
            <span className="font-bold text-[var(--text-primary)] text-lg tracking-tight">
              Nuera
            </span>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleSidebar}
          className="hover:bg-[var(--bg-elev-2)] h-8 w-8 p-0 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-card)]"
        >
          {isCollapsed ? (
            <MenuIcon className="w-4 h-4 text-[var(--text-secondary)]" />
          ) : (
            <ChevronLeftIcon className="w-4 h-4 text-[var(--text-secondary)]" />
          )}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {/* Main Navigation */}
        {navigationItems.map((item) => (
          <div key={item.id}>
            {/* Main Item */}
            <div className="relative">
              <div className="relative group">
                {/* Left accent indicator */}
                <div
                  className={cn(
                    "absolute left-0 top-1/2 -translate-y-1/2 w-0.5 rounded-full transition-all duration-150 cubic-bezier(0.2, 0.8, 0.2, 1)",
                    isActive(item.href)
                      ? "h-6 bg-[var(--accent)] opacity-100"
                      : "h-0 bg-[var(--accent)] opacity-60 group-hover:h-6 group-hover:opacity-60 group-focus-within:h-6 group-focus-within:opacity-60"
                  )}
                />

                <Link
                  to={item.href}
                  onKeyDown={(e) => handleKeyDown(e, item.id, !!item.subItems)}
                  className={cn(
                    "flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-medium relative overflow-hidden",
                    "transition-all duration-150 cubic-bezier(0.2, 0.8, 0.2, 1)",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-card)]",
                    isActive(item.href)
                      ? "bg-[var(--surface-card)] text-[var(--text-primary)] shadow-[0_1px_3px_0_var(--shadow-color),0_1px_2px_-1px_var(--shadow-color)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text-primary)] hover:shadow-[0_1px_2px_0_rgba(17,24,39,0.06)]",
                    isCollapsed && "justify-center px-2"
                  )}
                >
                  <item.icon
                    className={cn(
                      "w-5 h-5 flex-shrink-0 transition-all duration-150 cubic-bezier(0.2, 0.8, 0.2, 1)",
                      isActive(item.href)
                        ? "text-[var(--text-primary)]"
                        : "text-current group-hover:translate-x-0.5"
                    )}
                  />

                  {!isCollapsed && (
                    <>
                      <span className="flex-1 font-medium">{item.label}</span>
                      {item.badge && (
                        <span
                          className={cn(
                            "text-xs rounded-full px-2 py-0.5 min-w-[18px] text-center font-medium shadow-sm",
                            "bg-[var(--success)] text-[var(--text-inverse)]",
                            "transition-transform duration-120 hover:scale-100 scale-96"
                          )}
                        >
                          {item.badge}
                        </span>
                      )}
                      {item.subItems && (
                        <button
                          onClick={(e) => toggleExpanded(item.id, e)}
                          className="p-0.5 rounded hover:bg-[var(--surface-subtle)] transition-colors duration-150"
                          aria-label={
                            expandedItems.includes(item.id)
                              ? "Collapse"
                              : "Expand"
                          }
                        >
                          <ChevronRightIcon
                            className={cn(
                              "w-4 h-4 transition-transform duration-160 cubic-bezier(0.2, 0.8, 0.2, 1)",
                              isActive(item.href)
                                ? "text-[var(--text-primary)]"
                                : "text-[var(--text-muted)]",
                              expandedItems.includes(item.id)
                                ? "rotate-90"
                                : "rotate-0"
                            )}
                          />
                        </button>
                      )}
                    </>
                  )}
                </Link>

                {/* Tooltip for collapsed state */}
                {isCollapsed && (
                  <div className="absolute left-full top-1/2 -translate-y-1/2 ml-3 px-3 py-2 bg-[var(--surface-card)] text-[var(--text-primary)] text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-300 pointer-events-none whitespace-nowrap z-50 shadow-lg border border-[var(--border)]">
                    {item.label}
                    {item.badge && (
                      <span className="ml-2 bg-[var(--success)] text-[var(--text-inverse)] text-xs rounded-full px-1.5 py-0.5">
                        {item.badge}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Sub Items */}
            {item.subItems &&
              !isCollapsed &&
              expandedItems.includes(item.id) && (
                <div className="ml-8 mt-1 space-y-0.5 animate-in slide-in-from-top-2 duration-200">
                  {item.subItems.map((subItem) => (
                    <Link
                      key={subItem.id}
                      to={subItem.href}
                      className={cn(
                        "block px-3 py-2 text-sm rounded-lg font-medium relative",
                        "transition-all duration-150 cubic-bezier(0.2, 0.8, 0.2, 1)",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-card)]",
                        isSubItemActive(subItem.href)
                          ? "bg-[var(--accent-soft)] text-[var(--accent)] border-l-2 border-[var(--accent)]"
                          : "text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text-primary)]"
                      )}
                    >
                      {subItem.label}
                    </Link>
                  ))}
                </div>
              )}
          </div>
        ))}

        {/* Sales Channels Section */}
        {!isCollapsed && (
          <div className="pt-6">
            <div className="px-3 mb-3">
              <h3 className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">
                Sales Channels
              </h3>
            </div>
            {channelItems.map((channel) => (
              <div key={channel.id}>
                {/* Channel Item */}
                <div className="relative">
                  <div className="relative group">
                    {/* Left accent indicator */}
                    <div
                      className={cn(
                        "absolute left-0 top-1/2 -translate-y-1/2 w-0.5 rounded-full transition-all duration-150 cubic-bezier(0.2, 0.8, 0.2, 1)",
                        isActive(channel.href)
                          ? "h-6 bg-[var(--accent)] opacity-100"
                          : "h-0 bg-[var(--accent)] opacity-60 group-hover:h-6 group-hover:opacity-60 group-focus-within:h-6 group-focus-within:opacity-60"
                      )}
                    />

                    <Link
                      to={channel.href}
                      onKeyDown={(e) =>
                        handleKeyDown(e, channel.id, !!channel.subItems)
                      }
                      className={cn(
                        "flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-medium relative overflow-hidden",
                        "transition-all duration-150 cubic-bezier(0.2, 0.8, 0.2, 1)",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-card)]",
                        isActive(channel.href)
                          ? "bg-[var(--surface-card)] text-[var(--text-primary)] shadow-[0_1px_3px_0_var(--shadow-color),0_1px_2px_-1px_var(--shadow-color)]"
                          : "text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text-primary)] hover:shadow-[0_1px_2px_0_rgba(17,24,39,0.06)]"
                      )}
                    >
                      <channel.icon
                        className={cn(
                          "w-5 h-5 flex-shrink-0 transition-all duration-150 cubic-bezier(0.2, 0.8, 0.2, 1)",
                          isActive(channel.href)
                            ? "text-[var(--text-primary)]"
                            : "text-current group-hover:translate-x-0.5"
                        )}
                      />

                      <span className="flex-1 font-medium">
                        {channel.label}
                      </span>
                      {channel.status && (
                        <span
                          className={cn(
                            "text-xs px-2 py-0.5 rounded-full font-medium transition-transform duration-120 hover:scale-100 scale-96",
                            channel.status === "active"
                              ? "bg-[var(--success-bg)] text-[var(--success)]"
                              : channel.status === "draft"
                                ? "bg-[var(--warning-bg)] text-[var(--warning)]"
                                : "bg-[var(--surface-subtle)] text-[var(--text-muted)]"
                          )}
                        >
                          {channel.status}
                        </span>
                      )}
                      {channel.subItems && (
                        <button
                          onClick={(e) => toggleExpanded(channel.id, e)}
                          className="p-0.5 rounded hover:bg-[var(--surface-subtle)] transition-colors duration-150"
                          aria-label={
                            expandedItems.includes(channel.id)
                              ? "Collapse"
                              : "Expand"
                          }
                        >
                          <ChevronRightIcon
                            className={cn(
                              "w-4 h-4 transition-transform duration-160 cubic-bezier(0.2, 0.8, 0.2, 1)",
                              isActive(channel.href)
                                ? "text-[var(--text-primary)]"
                                : "text-[var(--text-muted)]",
                              expandedItems.includes(channel.id)
                                ? "rotate-90"
                                : "rotate-0"
                            )}
                          />
                        </button>
                      )}
                    </Link>

                    {/* Tooltip for collapsed state */}
                    {isCollapsed && (
                      <div className="absolute left-full top-1/2 -translate-y-1/2 ml-3 px-3 py-2 bg-[var(--surface-card)] text-[var(--text-primary)] text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-300 pointer-events-none whitespace-nowrap z-50 shadow-lg border border-[var(--border)]">
                        {channel.label}
                        {channel.status && (
                          <span className="ml-2 bg-[var(--success)] text-[var(--text-inverse)] text-xs rounded-full px-1.5 py-0.5">
                            {channel.status}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Channel Sub Items */}
                {channel.subItems &&
                  !isCollapsed &&
                  expandedItems.includes(channel.id) && (
                    <div className="ml-8 mt-1 space-y-0.5 animate-in slide-in-from-top-2 duration-200">
                      {channel.subItems.map((subItem) => (
                        <Link
                          key={subItem.id}
                          to={subItem.href}
                          className={cn(
                            "block px-3 py-2 text-sm rounded-lg font-medium relative",
                            "transition-all duration-150 cubic-bezier(0.2, 0.8, 0.2, 1)",
                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-card)]",
                            isSubItemActive(subItem.href)
                              ? "bg-[var(--success-bg)] text-[var(--success)] border-l-2 border-[var(--success)]"
                              : "text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text-primary)]"
                          )}
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  )}
              </div>
            ))}
          </div>
        )}
      </nav>

      {/* Footer */}
      {!isCollapsed && (
        <div className="p-4 border-t border-[var(--border)]">
          <div
            className="flex items-center space-x-3 px-3 py-2 rounded-xl hover:bg-[var(--surface-subtle)] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-card)]"
            tabIndex={0}
          >
            <img
              src="https://github.com/yusufhilmi.png"
              alt="User"
              className="w-9 h-9 rounded-full ring-2 ring-[var(--border)]"
            />

            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                Admin User
              </p>
              <p className="text-xs text-[var(--text-muted)] truncate">
                admin@nuera.com
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
