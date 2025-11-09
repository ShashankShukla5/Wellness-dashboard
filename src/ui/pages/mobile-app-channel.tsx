import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  SmartphoneIcon,
  BellIcon,
  PaletteIcon,
  SettingsIcon,
  DownloadIcon,
  PlayIcon,
  QrCodeIcon,
  ExternalLinkIcon,
  PlusIcon,
  EditIcon,
  TrashIcon,
  TrendingUpIcon,
  UsersIcon,
  StarIcon,
  ActivityIcon,
  RefreshCwIcon,
  ShieldCheckIcon,
} from "lucide-react";
import AppAccessModeSection from "@/ui/components/app-access-mode-section";
import AppAccessModePreview from "@/ui/components/app-access-mode-preview";
import {
  defaultAccessMode,
  type AppAccessMode,
} from "@/ui/data/app-access-mode-data";

interface AppSettings {
  design: {
    primaryColor: string;
    secondaryColor: string;
    logoUrl: string;
    splashScreen: string;
  };
  features: {
    bookingEnabled: boolean;
    membershipEnabled: boolean;
    classScheduleEnabled: boolean;
    chatEnabled: boolean;
    loyaltyEnabled: boolean;
  };
  notifications: {
    pushEnabled: boolean;
    emailEnabled: boolean;
    smsEnabled: boolean;
  };
}

interface NotificationTemplate {
  id: string;
  name: string;
  type: "booking" | "reminder" | "promotion" | "system";
  title: string;
  message: string;
  isActive: boolean;
  lastSent: string;
  sentCount: number;
}

const defaultSettings: AppSettings = {
  design: {
    primaryColor: "#059669",
    secondaryColor: "#0f766e",
    logoUrl:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop",
    splashScreen:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&h=800&fit=crop",
  },
  features: {
    bookingEnabled: true,
    membershipEnabled: true,
    classScheduleEnabled: true,
    chatEnabled: false,
    loyaltyEnabled: true,
  },
  notifications: {
    pushEnabled: true,
    emailEnabled: true,
    smsEnabled: false,
  },
};

const notificationTemplates: NotificationTemplate[] = [
  {
    id: "booking-confirmation",
    name: "Booking Confirmation",
    type: "booking",
    title: "Booking Confirmed! 🎉",
    message:
      "Your {{service}} appointment is confirmed for {{date}} at {{time}}.",
    isActive: true,
    lastSent: "2 hours ago",
    sentCount: 45,
  },
  {
    id: "appointment-reminder",
    name: "Appointment Reminder",
    type: "reminder",
    title: "Appointment Tomorrow",
    message: "Don't forget your {{service}} appointment tomorrow at {{time}}.",
    isActive: true,
    lastSent: "1 day ago",
    sentCount: 128,
  },
  {
    id: "class-promotion",
    name: "New Class Promotion",
    type: "promotion",
    title: "New Yoga Class Available! 🧘‍♀️",
    message: "Join our new morning yoga sessions. Book now and get 20% off!",
    isActive: false,
    lastSent: "1 week ago",
    sentCount: 89,
  },
];

export default function MobileAppChannel() {
  const [settings, setSettings] = useState<AppSettings>(defaultSettings);
  const [notifications, setNotifications] = useState<NotificationTemplate[]>(
    notificationTemplates
  );
  const [activeTab, setActiveTab] = useState("access-mode");
  const [selectedAccessMode, setSelectedAccessMode] =
    useState<AppAccessMode["id"]>(defaultAccessMode);

  const updateSettings = (
    section: keyof AppSettings,
    key: string,
    value: any
  ) => {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value,
      },
    }));
  };

  const toggleNotification = (id: string) => {
    setNotifications((prev) =>
      prev.map((notif) =>
        notif.id === id ? { ...notif, isActive: !notif.isActive } : notif
      )
    );
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "booking":
        return "bg-blue-100 text-blue-700";
      case "reminder":
        return "bg-amber-100 text-amber-700";
      case "promotion":
        return "bg-purple-100 text-purple-700";
      case "system":
        return "bg-slate-100 text-slate-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <SmartphoneIcon className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  Mobile App
                </h1>
                <p className="text-sm text-slate-600">
                  Manage your wellness center's mobile application
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline">
                <QrCodeIcon className="w-4 h-4 mr-2" />
                QR Code
              </Button>
              <Button variant="outline">
                <DownloadIcon className="w-4 h-4 mr-2" />
                Download APK
              </Button>
              <Button>
                <RefreshCwIcon className="w-4 h-4 mr-2" />
                Publish Update
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* App Status */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 h-full">
              <div className="flex flex-col justify-between h-full">
                <div>
                  <p className="text-sm text-slate-600">App Store Status</p>
                  <div className="flex items-center mt-1">
                    <Badge className="bg-green-100 text-green-700 mr-2">
                      Live
                    </Badge>
                    <SmartphoneIcon className="w-4 h-4 text-slate-400" />
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <ExternalLinkIcon className="w-4 h-4 mr-2" />
                  View
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 h-full">
              <div className="flex flex-col justify-between h-full">
                <div>
                  <p className="text-sm text-slate-600">Google Play Status</p>
                  <div className="flex items-center mt-1">
                    <Badge className="bg-green-100 text-green-700 mr-2">
                      Live
                    </Badge>
                    <SmartphoneIcon className="w-4 h-4 text-slate-400" />
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <ExternalLinkIcon className="w-4 h-4 mr-2" />
                  View
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Active Users</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    2,847
                  </p>
                  <p className="text-sm text-green-600 mt-1">
                    +12.5% this month
                  </p>
                </div>
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <UsersIcon className="w-5 h-5 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">App Rating</p>
                  <div className="flex items-center mt-1">
                    <p className="text-2xl font-bold text-slate-900 mr-2">
                      4.8
                    </p>
                    <div className="flex items-center">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <StarIcon
                          key={star}
                          className={`w-4 h-4 ${
                            star <= 4.8
                              ? "text-yellow-400 fill-current"
                              : "text-slate-300"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-green-600 mt-1">+0.3 this week</p>
                </div>
                {/* <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <StarIcon className="w-5 h-5 text-yellow-600" />
                </div> */}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Total Downloads</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">
                    12.4K
                  </p>
                  <p className="text-sm text-green-600 mt-1">
                    +8.2% this month
                  </p>
                </div>
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <TrendingUpIcon className="w-5 h-5 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Settings Panel */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>App Configuration</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="access-mode">
                      <ShieldCheckIcon className="w-4 h-4 mr-2" />
                      Access Mode
                    </TabsTrigger>
                    <TabsTrigger value="design">
                      <PaletteIcon className="w-4 h-4 mr-2" />
                      Design
                    </TabsTrigger>
                    <TabsTrigger value="features">
                      <SettingsIcon className="w-4 h-4 mr-2" />
                      Features
                    </TabsTrigger>
                    <TabsTrigger value="notifications">
                      <BellIcon className="w-4 h-4 mr-2" />
                      Notifications
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="access-mode" className="space-y-6 mt-6">
                    <AppAccessModeSection
                      selectedMode={selectedAccessMode}
                      onModeChange={setSelectedAccessMode}
                    />
                  </TabsContent>

                  <TabsContent value="design" className="space-y-6 mt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label className="text-sm font-medium">
                          Primary Color
                        </Label>
                        <div className="flex items-center space-x-3 mt-2">
                          <div
                            className="w-10 h-10 rounded-lg border border-slate-300"
                            style={{
                              backgroundColor: settings.design.primaryColor,
                            }}
                          />

                          <Input
                            type="color"
                            value={settings.design.primaryColor}
                            onChange={(e) =>
                              updateSettings(
                                "design",
                                "primaryColor",
                                e.target.value
                              )
                            }
                            className="w-20 h-10"
                          />

                          <Input
                            value={settings.design.primaryColor}
                            onChange={(e) =>
                              updateSettings(
                                "design",
                                "primaryColor",
                                e.target.value
                              )
                            }
                            className="flex-1"
                          />
                        </div>
                      </div>

                      <div>
                        <Label className="text-sm font-medium">
                          Secondary Color
                        </Label>
                        <div className="flex items-center space-x-3 mt-2">
                          <div
                            className="w-10 h-10 rounded-lg border border-slate-300"
                            style={{
                              backgroundColor: settings.design.secondaryColor,
                            }}
                          />

                          <Input
                            type="color"
                            value={settings.design.secondaryColor}
                            onChange={(e) =>
                              updateSettings(
                                "design",
                                "secondaryColor",
                                e.target.value
                              )
                            }
                            className="w-20 h-10"
                          />

                          <Input
                            value={settings.design.secondaryColor}
                            onChange={(e) =>
                              updateSettings(
                                "design",
                                "secondaryColor",
                                e.target.value
                              )
                            }
                            className="flex-1"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium">
                        App Logo URL
                      </Label>
                      <Input
                        value={settings.design.logoUrl}
                        onChange={(e) =>
                          updateSettings("design", "logoUrl", e.target.value)
                        }
                        className="mt-2"
                        placeholder="https://example.com/logo.png"
                      />
                    </div>

                    <div>
                      <Label className="text-sm font-medium">
                        Splash Screen URL
                      </Label>
                      <Input
                        value={settings.design.splashScreen}
                        onChange={(e) =>
                          updateSettings(
                            "design",
                            "splashScreen",
                            e.target.value
                          )
                        }
                        className="mt-2"
                        placeholder="https://example.com/splash.png"
                      />
                    </div>
                  </TabsContent>

                  <TabsContent value="features" className="space-y-4 mt-6">
                    {Object.entries(settings.features).map(([key, value]) => (
                      <div
                        key={key}
                        className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0"
                      >
                        <div>
                          <Label className="text-sm font-medium capitalize">
                            {key
                              .replace(/([A-Z])/g, " $1")
                              .replace(/^./, (str) => str.toUpperCase())}
                          </Label>
                          <p className="text-xs text-slate-600 mt-1">
                            {key === "bookingEnabled" &&
                              "Allow users to book appointments through the app"}
                            {key === "membershipEnabled" &&
                              "Enable membership management features"}
                            {key === "classScheduleEnabled" &&
                              "Show class schedules and allow bookings"}
                            {key === "chatEnabled" &&
                              "Enable in-app chat with staff"}
                            {key === "loyaltyEnabled" &&
                              "Enable loyalty points and rewards system"}
                          </p>
                        </div>
                        <Switch
                          checked={value}
                          onCheckedChange={(checked) =>
                            updateSettings("features", key, checked)
                          }
                        />
                      </div>
                    ))}
                  </TabsContent>

                  <TabsContent value="notifications" className="space-y-4 mt-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-semibold">
                        Notification Templates
                      </h3>
                      <Button size="sm">
                        <PlusIcon className="w-4 h-4 mr-2" />
                        Add Template
                      </Button>
                    </div>

                    {/* Notification Settings */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                      {Object.entries(settings.notifications).map(
                        ([key, value]) => (
                          <div
                            key={key}
                            className="flex items-center justify-between p-4 border border-slate-200 rounded-lg"
                          >
                            <div>
                              <Label className="text-sm font-medium capitalize">
                                {key
                                  .replace(/([A-Z])/g, " $1")
                                  .replace(/^./, (str) => str.toUpperCase())}
                              </Label>
                              <p className="text-xs text-slate-600 mt-1">
                                {key === "pushEnabled" &&
                                  "Send push notifications to mobile devices"}
                                {key === "emailEnabled" &&
                                  "Send email notifications to members"}
                                {key === "smsEnabled" &&
                                  "Send SMS text message notifications"}
                              </p>
                            </div>
                            <Switch
                              checked={value}
                              onCheckedChange={(checked) =>
                                updateSettings("notifications", key, checked)
                              }
                            />
                          </div>
                        )
                      )}
                    </div>

                    <div className="space-y-4">
                      {notifications.map((notification) => (
                        <Card
                          key={notification.id}
                          className="border border-slate-200"
                        >
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center space-x-3 mb-2">
                                  <h4 className="font-medium">
                                    {notification.name}
                                  </h4>
                                  <Badge
                                    className={getTypeColor(notification.type)}
                                  >
                                    {notification.type}
                                  </Badge>
                                  <Switch
                                    checked={notification.isActive}
                                    onCheckedChange={() =>
                                      toggleNotification(notification.id)
                                    }
                                    size="sm"
                                  />
                                </div>
                                <p className="text-sm font-medium text-slate-900 mb-1">
                                  {notification.title}
                                </p>
                                <p className="text-sm text-slate-600 mb-2">
                                  {notification.message}
                                </p>
                                <div className="flex items-center space-x-4 text-xs text-slate-500">
                                  <span>
                                    Last sent: {notification.lastSent}
                                  </span>
                                  <span>
                                    Sent: {notification.sentCount} times
                                  </span>
                                </div>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Button variant="outline" size="sm">
                                  <EditIcon className="w-4 h-4" />
                                </Button>
                                <Button variant="outline" size="sm">
                                  <TrashIcon className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* App Preview */}
          <div className="lg:col-span-1">
            {activeTab === "access-mode" ? (
              <div className="sticky top-6">
                <AppAccessModePreview
                  selectedMode={selectedAccessMode}
                  primaryColor={settings.design.primaryColor}
                  secondaryColor={settings.design.secondaryColor}
                  logoUrl={settings.design.logoUrl}
                />
              </div>
            ) : (
              <Card className="sticky top-6">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <SmartphoneIcon className="w-5 h-5 mr-2" />
                    App Preview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mx-auto w-64">
                    <div className="bg-slate-900 rounded-3xl p-2 shadow-2xl">
                      <div className="bg-white rounded-2xl overflow-hidden h-96 relative">
                        {/* Phone Status Bar */}
                        <div className="bg-slate-900 h-6 flex items-center justify-center">
                          <div className="w-16 h-1 bg-slate-600 rounded-full"></div>
                        </div>

                        {/* App Header */}
                        <div
                          className="px-4 py-3 flex items-center justify-between"
                          style={{
                            backgroundColor: settings.design.primaryColor,
                          }}
                        >
                          <img
                            src={settings.design.logoUrl}
                            alt="App Logo"
                            className="w-8 h-8 rounded-lg object-cover"
                          />

                          <h1 className="text-white font-semibold">Wellness</h1>
                          <BellIcon className="w-5 h-5 text-white" />
                        </div>

                        {/* App Content */}
                        <div className="p-4 space-y-4">
                          <div className="text-center">
                            <h2 className="font-semibold text-slate-900 mb-2">
                              Welcome Back!
                            </h2>
                            <p className="text-sm text-slate-600">
                              Ready for your wellness journey?
                            </p>
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            {settings.features.bookingEnabled && (
                              <div
                                className="p-3 rounded-lg text-center"
                                style={{
                                  backgroundColor: `${settings.design.primaryColor}20`,
                                }}
                              >
                                <div className="text-xs font-medium">
                                  Book Now
                                </div>
                              </div>
                            )}
                            {settings.features.classScheduleEnabled && (
                              <div
                                className="p-3 rounded-lg text-center"
                                style={{
                                  backgroundColor: `${settings.design.secondaryColor}20`,
                                }}
                              >
                                <div className="text-xs font-medium">
                                  Classes
                                </div>
                              </div>
                            )}
                            {settings.features.membershipEnabled && (
                              <div className="p-3 bg-slate-100 rounded-lg text-center">
                                <div className="text-xs font-medium">
                                  Membership
                                </div>
                              </div>
                            )}
                            {settings.features.loyaltyEnabled && (
                              <div className="p-3 bg-slate-100 rounded-lg text-center">
                                <div className="text-xs font-medium">
                                  Rewards
                                </div>
                              </div>
                            )}
                          </div>

                          <div className="space-y-2">
                            <div className="text-xs font-medium text-slate-700">
                              Upcoming
                            </div>
                            <div className="bg-slate-50 p-2 rounded-lg">
                              <div className="text-xs font-medium">
                                Yoga Class
                              </div>
                              <div className="text-xs text-slate-600">
                                Today, 2:00 PM
                              </div>
                            </div>
                          </div>

                          {/* App Navigation Bar */}
                          <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-4 py-2">
                            <div className="flex justify-around">
                              <div className="text-center">
                                <div className="w-6 h-6 mx-auto mb-1 bg-slate-200 rounded" />

                                <div className="text-xs text-slate-600">
                                  Home
                                </div>
                              </div>
                              <div className="text-center">
                                <div className="w-6 h-6 mx-auto mb-1 bg-slate-200 rounded" />

                                <div className="text-xs text-slate-600">
                                  Book
                                </div>
                              </div>
                              <div className="text-center">
                                <div className="w-6 h-6 mx-auto mb-1 bg-slate-200 rounded" />

                                <div className="text-xs text-slate-600">
                                  Classes
                                </div>
                              </div>
                              <div className="text-center">
                                <div className="w-6 h-6 mx-auto mb-1 bg-slate-200 rounded" />

                                <div className="text-xs text-slate-600">
                                  Profile
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
