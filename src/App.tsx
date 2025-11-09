import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import DashboardLayout from "@/ui/layouts/dashboard-layout";
import { generateThemeCSS, themeUtils } from "@/ui/data/theme-tokens";
import { useEffect } from "react";
import Dashboard from "@/ui/pages/dashboard";
import FrontDesk from "@/ui/pages/front-desk";
import PointOfSale from "@/ui/pages/point-of-sale";
import Scheduler from "@/ui/pages/scheduler";
import Bookings from "@/ui/pages/bookings";
import Members from "@/ui/pages/members";
import Services from "@/ui/pages/services";
import ServiceEdit from "@/ui/pages/service-edit";
import Retail from "@/ui/pages/retail";
import RetailProductEdit from "@/ui/pages/retail-product-edit";
import ProductDetailView from "@/ui/pages/product-detail-view";
import Inventory from "@/ui/pages/inventory";
import InventoryItemEdit from "@/ui/pages/inventory-item-edit";
import Finance from "@/ui/pages/finance";
import InsightsDashboard from "@/ui/pages/insights-dashboard-fixed";
import ReportsListing from "@/ui/pages/reports-listing";
import ReportDetail from "@/ui/pages/report-detail";
import InsightsAI from "@/ui/pages/insights-ai";
import MyCommissions from "@/ui/pages/my-commissions";
import CommissionReportPage from "@/ui/pages/commission-report";
import MemberRegistration from "@/ui/pages/member-registration";

import MobileAppChannel from "@/ui/pages/mobile-app-channel";
import WebsiteChannel from "@/ui/pages/website-channel";
import CustomChannel from "@/ui/pages/custom-channel";
import { Button } from "@/components/ui/button";
import {
  RefreshCwIcon,
  DownloadIcon,
  PlusIcon,
  SettingsIcon,
} from "lucide-react";

// Placeholder components for other routes
const PlaceholderPage = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => (
  <div className="space-y-8">
    <div className="bg-white rounded-2xl border border-slate-200/60 p-8 text-center shadow-sm backdrop-blur-sm">
      <div className="w-16 h-16 bg-gradient-to-br from-indigo-900 to-indigo-800 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-indigo-900/25">
        <span className="text-white font-bold text-xl">🚀</span>
      </div>
      <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">
        {title}
      </h2>
      <p className="text-slate-600 mb-8 text-lg font-medium max-w-2xl mx-auto leading-relaxed">
        {description}
      </p>
      <div className="bg-gradient-to-br from-slate-50 to-slate-100/50 rounded-xl p-6 border border-slate-200/60">
        <p className="text-sm text-slate-600 font-medium">
          This page is part of the Nuera Health Club Platform prototype. The
          full implementation would include comprehensive features for{" "}
          <span className="font-bold text-indigo-900">
            {title.toLowerCase()}
          </span>
          .
        </p>
      </div>
    </div>
  </div>
);

export default function HealthClubPlatform() {
  // Initialize theme system
  useEffect(() => {
    // Inject theme CSS
    const styleElement = document.createElement("style");
    styleElement.textContent = generateThemeCSS();
    document.head.appendChild(styleElement);

    // Initialize theme
    themeUtils.initializeTheme();

    return () => {
      document.head.removeChild(styleElement);
    };
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* Dashboard Route */}
        <Route
          path="/"
          element={
            <DashboardLayout
              title="Dashboard Overview"
              subtitle="Welcome back! Here's what's happening at your wellness center today."
              actions={
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-slate-200/60 hover:bg-slate-50 transition-colors font-semibold h-9"
                  >
                    <RefreshCwIcon className="w-4 h-4 mr-2" />
                    Refresh
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-slate-200/60 hover:bg-slate-50 transition-colors font-semibold h-9"
                  >
                    <DownloadIcon className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700 shadow-lg shadow-indigo-900/25 rounded-xl font-semibold h-9"
                  >
                    <PlusIcon className="w-4 h-4 mr-2" />
                    Quick Add
                  </Button>
                </>
              }
            >
              <Dashboard />
            </DashboardLayout>
          }
        />

        {/* Front Desk Routes */}
        <Route
          path="/front-desk"
          element={
            <DashboardLayout
              title="Front Desk Operations"
              subtitle="Manage daily operations, check-ins, and member services"
              actions={
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-slate-200/60 hover:bg-slate-50 transition-colors font-semibold h-9"
                  >
                    <RefreshCwIcon className="w-4 h-4 mr-2" />
                    Refresh
                  </Button>
                </>
              }
            >
              <FrontDesk />
            </DashboardLayout>
          }
        />

        <Route
          path="/front-desk/scheduler"
          element={
            <DashboardLayout
              title="Scheduler"
              subtitle="Manage appointments and class schedules"
              actions={
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-slate-200/60 hover:bg-slate-50 transition-colors font-semibold h-9"
                  >
                    <RefreshCwIcon className="w-4 h-4 mr-2" />
                    Refresh
                  </Button>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700 shadow-lg shadow-indigo-900/25 rounded-xl font-semibold h-9"
                  >
                    <PlusIcon className="w-4 h-4 mr-2" />
                    New Booking
                  </Button>
                </>
              }
            >
              <Scheduler />
            </DashboardLayout>
          }
        />

        <Route
          path="/front-desk/today"
          element={
            <DashboardLayout
              title="Point of Sale"
              subtitle="Process F&B and retail transactions efficiently - services managed via front desk"
              actions={
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-slate-200/60 hover:bg-slate-50 transition-colors font-semibold h-9"
                  >
                    <RefreshCwIcon className="w-4 h-4 mr-2" />
                    Refresh
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-slate-200/60 hover:bg-slate-50 transition-colors font-semibold h-9"
                  >
                    <DownloadIcon className="w-4 h-4 mr-2" />
                    Print Receipt
                  </Button>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700 shadow-lg shadow-indigo-900/25 rounded-xl font-semibold h-9"
                  >
                    <PlusIcon className="w-4 h-4 mr-2" />
                    POS Settings
                  </Button>
                </>
              }
            >
              <PointOfSale />
            </DashboardLayout>
          }
        />

        {/* Other Main Routes */}
        <Route
          path="/bookings"
          element={
            <DashboardLayout
              title="Bookings Management"
              subtitle="Manage all appointments and class bookings"
              actions={
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-slate-200/60 hover:bg-slate-50 transition-colors font-semibold h-9"
                  >
                    <DownloadIcon className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700 shadow-lg shadow-indigo-900/25 rounded-xl font-semibold h-9"
                  >
                    <PlusIcon className="w-4 h-4 mr-2" />
                    New Booking
                  </Button>
                </>
              }
            >
              <Bookings />
            </DashboardLayout>
          }
        />

        <Route
          path="/members"
          element={
            <DashboardLayout
              title="Member Directory"
              subtitle="Manage member profiles, memberships, and engagement"
              actions={
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-slate-200/60 hover:bg-slate-50 transition-colors font-semibold h-9"
                  >
                    <DownloadIcon className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700 shadow-lg shadow-indigo-900/25 rounded-xl font-semibold h-9"
                  >
                    <PlusIcon className="w-4 h-4 mr-2" />
                    Add Member
                  </Button>
                </>
              }
            >
              <Members />
            </DashboardLayout>
          }
        />

        {/* Individual Member Route */}
        <Route
          path="/members/:memberId"
          element={
            <DashboardLayout
              title="Member Directory"
              subtitle="Manage member profiles, memberships, and engagement"
              actions={
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-slate-200/60 hover:bg-slate-50 transition-colors font-semibold h-9"
                  >
                    <DownloadIcon className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700 shadow-lg shadow-indigo-900/25 rounded-xl font-semibold h-9"
                  >
                    <PlusIcon className="w-4 h-4 mr-2" />
                    Add Member
                  </Button>
                </>
              }
            >
              <Members />
            </DashboardLayout>
          }
        />

        <Route
          path="/services"
          element={
            <DashboardLayout
              title="Services Management"
              subtitle="Manage spa, fitness, and event services with comprehensive analytics"
              actions={
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-slate-200/60 hover:bg-slate-50 transition-colors font-semibold h-9"
                  >
                    <DownloadIcon className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-slate-200/60 hover:bg-slate-50 transition-colors font-semibold h-9"
                  >
                    <SettingsIcon className="w-4 h-4 mr-2" />
                    Settings
                  </Button>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700 shadow-lg shadow-indigo-900/25 rounded-xl font-semibold h-9"
                  >
                    <PlusIcon className="w-4 h-4 mr-2" />
                    Add Service
                  </Button>
                </>
              }
            >
              <Services />
            </DashboardLayout>
          }
        />

        {/* Service Edit Routes */}
        <Route path="/services/edit/:serviceId" element={<ServiceEdit />} />

        <Route path="/services/new" element={<ServiceEdit />} />

        <Route
          path="/retail"
          element={
            <DashboardLayout
              title="Retail Management"
              subtitle="Manage retail products and sales with comprehensive analytics"
              actions={
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-slate-200/60 hover:bg-slate-50 transition-colors font-semibold h-9"
                  >
                    <DownloadIcon className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-slate-200/60 hover:bg-slate-50 transition-colors font-semibold h-9"
                  >
                    <SettingsIcon className="w-4 h-4 mr-2" />
                    Settings
                  </Button>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700 shadow-lg shadow-indigo-900/25 rounded-xl font-semibold h-9"
                  >
                    <PlusIcon className="w-4 h-4 mr-2" />
                    Add Product
                  </Button>
                </>
              }
            >
              <Retail />
            </DashboardLayout>
          }
        />

        {/* Retail Product Edit Routes */}
        <Route path="/retail/edit/:productId" element={<RetailProductEdit />} />

        <Route path="/retail/new" element={<RetailProductEdit />} />

        {/* Product Detail Route */}
        <Route
          path="/retail/product/:productId"
          element={<ProductDetailView />}
        />

        <Route
          path="/inventory"
          element={
            <DashboardLayout
              title="Inventory Management"
              subtitle="Track and manage facility inventory with usage analytics"
              actions={
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-slate-200/60 hover:bg-slate-50 transition-colors font-semibold h-9"
                  >
                    <DownloadIcon className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-slate-200/60 hover:bg-slate-50 transition-colors font-semibold h-9"
                  >
                    <SettingsIcon className="w-4 h-4 mr-2" />
                    Settings
                  </Button>
                  <Link to="/inventory/new">
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700 shadow-lg shadow-indigo-900/25 rounded-xl font-semibold h-9"
                    >
                      <PlusIcon className="w-4 h-4 mr-2" />
                      Add Item
                    </Button>
                  </Link>
                </>
              }
            >
              <Inventory />
            </DashboardLayout>
          }
        />

        {/* Inventory Item Edit Routes */}
        <Route path="/inventory/edit/:itemId" element={<InventoryItemEdit />} />

        <Route path="/inventory/new" element={<InventoryItemEdit />} />

        <Route
          path="/finance"
          element={
            <DashboardLayout
              title="Financial Management"
              subtitle="Revenue tracking, billing, and financial reports"
              actions={
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-slate-200/60 hover:bg-slate-50 transition-colors font-semibold h-9"
                  >
                    <RefreshCwIcon className="w-4 h-4 mr-2" />
                    Refresh
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-slate-200/60 hover:bg-slate-50 transition-colors font-semibold h-9"
                  >
                    <DownloadIcon className="w-4 h-4 mr-2" />
                    Export Report
                  </Button>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700 shadow-lg shadow-indigo-900/25 rounded-xl font-semibold h-9"
                  >
                    <SettingsIcon className="w-4 h-4 mr-2" />
                    Payment Settings
                  </Button>
                </>
              }
            >
              <Finance />
            </DashboardLayout>
          }
        />

        {/* Insights Routes */}
        <Route
          path="/insights"
          element={
            <DashboardLayout
              title="Analytics Dashboard"
              subtitle="Comprehensive insights and analytics for your wellness center"
              actions={
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-slate-200/60 hover:bg-slate-50 transition-colors font-semibold h-9"
                  >
                    <RefreshCwIcon className="w-4 h-4 mr-2" />
                    Refresh
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-slate-200/60 hover:bg-slate-50 transition-colors font-semibold h-9"
                  >
                    <DownloadIcon className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700 shadow-lg shadow-indigo-900/25 rounded-xl font-semibold h-9"
                  >
                    <SettingsIcon className="w-4 h-4 mr-2" />
                    Customize
                  </Button>
                </>
              }
            >
              <InsightsDashboard />
            </DashboardLayout>
          }
        />

        <Route
          path="/insights/reports"
          element={
            <DashboardLayout
              title="Reports"
              subtitle="Generate and view detailed reports and analytics"
              actions={
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-slate-200/60 hover:bg-slate-50 transition-colors font-semibold h-9"
                  >
                    <RefreshCwIcon className="w-4 h-4 mr-2" />
                    Refresh
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-slate-200/60 hover:bg-slate-50 transition-colors font-semibold h-9"
                  >
                    <DownloadIcon className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700 shadow-lg shadow-indigo-900/25 rounded-xl font-semibold h-9"
                  >
                    <PlusIcon className="w-4 h-4 mr-2" />
                    New Report
                  </Button>
                </>
              }
            >
              <ReportsListing />
            </DashboardLayout>
          }
        />

        {/* Individual Report Detail Route */}
        <Route path="/insights/reports/:reportId" element={<ReportDetail />} />

        <Route
          path="/insights/ai-insights"
          element={
            <DashboardLayout
              title="AI Insights"
              subtitle="AI-powered recommendations and business intelligence"
              actions={
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-slate-200/60 hover:bg-slate-50 transition-colors font-semibold h-9"
                  >
                    <RefreshCwIcon className="w-4 h-4 mr-2" />
                    Refresh
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-slate-200/60 hover:bg-slate-50 transition-colors font-semibold h-9"
                  >
                    <DownloadIcon className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700 shadow-lg shadow-indigo-900/25 rounded-xl font-semibold h-9"
                  >
                    <SettingsIcon className="w-4 h-4 mr-2" />
                    AI Settings
                  </Button>
                </>
              }
            >
              <InsightsAI />
            </DashboardLayout>
          }
        />

        <Route
          path="/settings"
          element={
            <DashboardLayout
              title="System Settings"
              subtitle="Configure platform settings and preferences"
            >
              <PlaceholderPage
                title="System Configuration"
                description="Platform configuration including user management, facility settings, integrations, and system preferences."
              />
            </DashboardLayout>
          }
        />

        {/* Commission Routes */}
        <Route
          path="/my-commissions"
          element={
            <DashboardLayout
              title="My Commissions"
              subtitle="Track your commission earnings and performance"
              actions={
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-slate-200/60 hover:bg-slate-50 transition-colors font-semibold h-9"
                  >
                    <DownloadIcon className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                </>
              }
            >
              <MyCommissions />
            </DashboardLayout>
          }
        />

        <Route
          path="/commission-report"
          element={
            <DashboardLayout
              title="Commission Reports"
              subtitle="Manage staff commissions and track performance"
              actions={
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-slate-200/60 hover:bg-slate-50 transition-colors font-semibold h-9"
                  >
                    <RefreshCwIcon className="w-4 h-4 mr-2" />
                    Refresh
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-xl border-slate-200/60 hover:bg-slate-50 transition-colors font-semibold h-9"
                  >
                    <DownloadIcon className="w-4 h-4 mr-2" />
                    Export All
                  </Button>
                </>
              }
            >
              <CommissionReportPage />
            </DashboardLayout>
          }
        />

        {/* Channel Routes */}
        {/* Profile and User Routes */}
        <Route
          path="/profile"
          element={
            <DashboardLayout
              title="My Profile"
              subtitle="Manage your account settings and preferences"
            >
              <PlaceholderPage
                title="User Profile"
                description="Manage your personal information, preferences, and account settings."
              />
            </DashboardLayout>
          }
        />

        <Route
          path="/notifications"
          element={
            <DashboardLayout
              title="Notifications"
              subtitle="Manage your notification preferences"
            >
              <PlaceholderPage
                title="Notification Center"
                description="View and manage your notifications, alerts, and communication preferences."
              />
            </DashboardLayout>
          }
        />

        <Route
          path="/help"
          element={
            <DashboardLayout
              title="Help & Support"
              subtitle="Get help and support resources"
            >
              <PlaceholderPage
                title="Help Center"
                description="Access documentation, tutorials, and support resources for the platform."
              />
            </DashboardLayout>
          }
        />

        <Route
          path="/admin"
          element={
            <DashboardLayout
              title="Admin Panel"
              subtitle="System administration and management"
            >
              <PlaceholderPage
                title="Administration"
                description="Advanced system administration, user management, and platform configuration."
              />
            </DashboardLayout>
          }
        />

        <Route
          path="/channels/mobile-app"
          element={
            <DashboardLayout
              title="Mobile App"
              subtitle="Manage your wellness center's mobile application"
            >
              <MobileAppChannel />
            </DashboardLayout>
          }
        />

        <Route
          path="/channels/website"
          element={
            <DashboardLayout
              title="Website"
              subtitle="Manage your wellness center's website presence"
            >
              <WebsiteChannel />
            </DashboardLayout>
          }
        />

        <Route
          path="/channels/custom-channel"
          element={
            <DashboardLayout
              title="Custom Channel Integration"
              subtitle="Seamlessly integrate with your existing digital infrastructure"
            >
              <CustomChannel />
            </DashboardLayout>
          }
        />

        {/* Member Registration Route (Public) */}
        <Route path="/register" element={<MemberRegistration />} />

        {/* Catch all route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
