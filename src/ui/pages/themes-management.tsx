import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  ArrowLeftIcon,
  EyeIcon,
  SaveIcon,
  UndoIcon,
  RedoIcon,
  PaletteIcon,
  LayoutIcon,
  TypeIcon,
  ImageIcon,
  SettingsIcon,
  MonitorIcon,
  TabletIcon,
  SmartphoneIcon,
} from "lucide-react";
import { Link } from "react-router-dom";

interface ThemeSettings {
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  };
  typography: {
    headingFont: string;
    bodyFont: string;
    fontSize: string;
  };
  layout: {
    headerStyle: string;
    footerStyle: string;
    sidebarEnabled: boolean;
  };
  branding: {
    logo: string;
    tagline: string;
    description: string;
  };
}

const defaultSettings: ThemeSettings = {
  colors: {
    primary: "#059669",
    secondary: "#0f766e",
    accent: "#f59e0b",
    background: "#ffffff",
    text: "#1f2937",
  },
  typography: {
    headingFont: "Inter",
    bodyFont: "Inter",
    fontSize: "16px",
  },
  layout: {
    headerStyle: "modern",
    footerStyle: "minimal",
    sidebarEnabled: false,
  },
  branding: {
    logo: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=80&fit=crop",
    tagline: "Your Wellness Journey Starts Here",
    description:
      "Premium wellness center offering spa, fitness, and holistic health services.",
  },
};

export default function ThemesManagement() {
  const [settings, setSettings] = useState<ThemeSettings>(defaultSettings);
  const [activeDevice, setActiveDevice] = useState<
    "desktop" | "tablet" | "mobile"
  >("desktop");
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const updateSettings = (
    section: keyof ThemeSettings,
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
    setHasUnsavedChanges(true);
  };

  const handleSave = () => {
    console.log("Saving theme settings:", settings);
    setHasUnsavedChanges(false);
  };

  const handlePreview = () => {
    window.open("/preview", "_blank");
  };

  const getDeviceWidth = () => {
    switch (activeDevice) {
      case "desktop":
        return "w-full";
      case "tablet":
        return "w-3/4 mx-auto";
      case "mobile":
        return "w-80 mx-auto";
      default:
        return "w-full";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link
                to="/channels/online-store"
                className="flex items-center text-slate-600 hover:text-slate-900"
              >
                <ArrowLeftIcon className="w-5 h-5 mr-2" />
                Back to Online Store
              </Link>
              <div className="h-6 w-px bg-slate-300" />

              <div>
                <h1 className="text-xl font-bold text-slate-900">
                  Customize Wellness Pro
                </h1>
                <p className="text-sm text-slate-600">
                  {hasUnsavedChanges ? "Unsaved changes" : "All changes saved"}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              {/* Device Preview Toggle */}
              <div className="flex items-center bg-slate-100 rounded-lg p-1">
                <Button
                  variant={activeDevice === "desktop" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setActiveDevice("desktop")}
                  className="h-8 px-3"
                >
                  <MonitorIcon className="w-4 h-4" />
                </Button>
                <Button
                  variant={activeDevice === "tablet" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setActiveDevice("tablet")}
                  className="h-8 px-3"
                >
                  <TabletIcon className="w-4 h-4" />
                </Button>
                <Button
                  variant={activeDevice === "mobile" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setActiveDevice("mobile")}
                  className="h-8 px-3"
                >
                  <SmartphoneIcon className="w-4 h-4" />
                </Button>
              </div>

              <div className="h-6 w-px bg-slate-300" />

              <Button variant="outline" onClick={handlePreview}>
                <EyeIcon className="w-4 h-4 mr-2" />
                Preview
              </Button>
              <Button onClick={handleSave} disabled={!hasUnsavedChanges}>
                <SaveIcon className="w-4 h-4 mr-2" />
                Save
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Settings Panel */}
        <div className="w-80 bg-white border-r border-slate-200 h-screen overflow-y-auto">
          <div className="p-6">
            <Tabs defaultValue="colors" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="colors" className="p-2">
                  <PaletteIcon className="w-4 h-4" />
                </TabsTrigger>
                <TabsTrigger value="typography" className="p-2">
                  <TypeIcon className="w-4 h-4" />
                </TabsTrigger>
                <TabsTrigger value="layout" className="p-2">
                  <LayoutIcon className="w-4 h-4" />
                </TabsTrigger>
                <TabsTrigger value="branding" className="p-2">
                  <ImageIcon className="w-4 h-4" />
                </TabsTrigger>
              </TabsList>

              <TabsContent value="colors" className="space-y-4 mt-6">
                <div>
                  <Label className="text-sm font-medium">Colors</Label>
                  <div className="space-y-3 mt-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-sm">Primary</Label>
                      <div className="flex items-center space-x-2">
                        <div
                          className="w-6 h-6 rounded border border-slate-300"
                          style={{ backgroundColor: settings.colors.primary }}
                        />

                        <Input
                          type="color"
                          value={settings.colors.primary}
                          onChange={(e) =>
                            updateSettings("colors", "primary", e.target.value)
                          }
                          className="w-16 h-8 p-1 border-0"
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="text-sm">Secondary</Label>
                      <div className="flex items-center space-x-2">
                        <div
                          className="w-6 h-6 rounded border border-slate-300"
                          style={{ backgroundColor: settings.colors.secondary }}
                        />

                        <Input
                          type="color"
                          value={settings.colors.secondary}
                          onChange={(e) =>
                            updateSettings(
                              "colors",
                              "secondary",
                              e.target.value
                            )
                          }
                          className="w-16 h-8 p-1 border-0"
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="text-sm">Accent</Label>
                      <div className="flex items-center space-x-2">
                        <div
                          className="w-6 h-6 rounded border border-slate-300"
                          style={{ backgroundColor: settings.colors.accent }}
                        />

                        <Input
                          type="color"
                          value={settings.colors.accent}
                          onChange={(e) =>
                            updateSettings("colors", "accent", e.target.value)
                          }
                          className="w-16 h-8 p-1 border-0"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="typography" className="space-y-4 mt-6">
                <div>
                  <Label className="text-sm font-medium">Typography</Label>
                  <div className="space-y-3 mt-2">
                    <div>
                      <Label className="text-sm">Heading Font</Label>
                      <select
                        value={settings.typography.headingFont}
                        onChange={(e) =>
                          updateSettings(
                            "typography",
                            "headingFont",
                            e.target.value
                          )
                        }
                        className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-md"
                      >
                        <option value="Inter">Inter</option>
                        <option value="Poppins">Poppins</option>
                        <option value="Roboto">Roboto</option>
                        <option value="Open Sans">Open Sans</option>
                      </select>
                    </div>
                    <div>
                      <Label className="text-sm">Body Font</Label>
                      <select
                        value={settings.typography.bodyFont}
                        onChange={(e) =>
                          updateSettings(
                            "typography",
                            "bodyFont",
                            e.target.value
                          )
                        }
                        className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-md"
                      >
                        <option value="Inter">Inter</option>
                        <option value="Poppins">Poppins</option>
                        <option value="Roboto">Roboto</option>
                        <option value="Open Sans">Open Sans</option>
                      </select>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="layout" className="space-y-4 mt-6">
                <div>
                  <Label className="text-sm font-medium">Layout</Label>
                  <div className="space-y-3 mt-2">
                    <div>
                      <Label className="text-sm">Header Style</Label>
                      <select
                        value={settings.layout.headerStyle}
                        onChange={(e) =>
                          updateSettings(
                            "layout",
                            "headerStyle",
                            e.target.value
                          )
                        }
                        className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-md"
                      >
                        <option value="modern">Modern</option>
                        <option value="classic">Classic</option>
                        <option value="minimal">Minimal</option>
                      </select>
                    </div>
                    <div className="flex items-center justify-between">
                      <Label className="text-sm">Enable Sidebar</Label>
                      <Switch
                        checked={settings.layout.sidebarEnabled}
                        onCheckedChange={(checked) =>
                          updateSettings("layout", "sidebarEnabled", checked)
                        }
                      />
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="branding" className="space-y-4 mt-6">
                <div>
                  <Label className="text-sm font-medium">Branding</Label>
                  <div className="space-y-3 mt-2">
                    <div>
                      <Label className="text-sm">Tagline</Label>
                      <Input
                        value={settings.branding.tagline}
                        onChange={(e) =>
                          updateSettings("branding", "tagline", e.target.value)
                        }
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label className="text-sm">Description</Label>
                      <Textarea
                        value={settings.branding.description}
                        onChange={(e) =>
                          updateSettings(
                            "branding",
                            "description",
                            e.target.value
                          )
                        }
                        className="mt-1"
                        rows={3}
                      />
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Preview Panel */}
        <div className="flex-1 p-6">
          <div className={`${getDeviceWidth()} transition-all duration-300`}>
            <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-slate-200">
              {/* Preview Header */}
              <div
                className="px-6 py-4 border-b border-slate-200"
                style={{ backgroundColor: settings.colors.primary }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img
                      src={settings.branding.logo}
                      alt="Logo"
                      className="w-12 h-12 rounded-lg object-cover"
                    />

                    <div>
                      <h1 className="text-white font-bold text-lg">
                        Wellness Center
                      </h1>
                      <p className="text-white/80 text-sm">
                        {settings.branding.tagline}
                      </p>
                    </div>
                  </div>
                  <nav className="hidden md:flex items-center space-x-6">
                    <a href="#" className="text-white hover:text-white/80">
                      Services
                    </a>
                    <a href="#" className="text-white hover:text-white/80">
                      About
                    </a>
                    <a href="#" className="text-white hover:text-white/80">
                      Contact
                    </a>
                  </nav>
                </div>
              </div>

              {/* Preview Content */}
              <div className="p-6">
                <div className="text-center mb-8">
                  <h2
                    className="text-3xl font-bold mb-4"
                    style={{
                      color: settings.colors.text,
                      fontFamily: settings.typography.headingFont,
                    }}
                  >
                    Welcome to Your Wellness Journey
                  </h2>
                  <p
                    className="text-lg"
                    style={{
                      color: settings.colors.text,
                      fontFamily: settings.typography.bodyFont,
                    }}
                  >
                    {settings.branding.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {["Spa Services", "Fitness Classes", "Wellness Programs"].map(
                    (service, index) => (
                      <div
                        key={index}
                        className="text-center p-6 border border-slate-200 rounded-lg"
                      >
                        <div
                          className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                          style={{ backgroundColor: settings.colors.accent }}
                        >
                          <span className="text-white font-bold">
                            {index + 1}
                          </span>
                        </div>
                        <h3
                          className="font-semibold mb-2"
                          style={{
                            color: settings.colors.text,
                            fontFamily: settings.typography.headingFont,
                          }}
                        >
                          {service}
                        </h3>
                        <p
                          className="text-sm"
                          style={{
                            color: settings.colors.text,
                            fontFamily: settings.typography.bodyFont,
                          }}
                        >
                          Discover our premium {service.toLowerCase()} designed
                          for your wellbeing.
                        </p>
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Preview Footer */}
              <div className="bg-slate-100 px-6 py-4 border-t border-slate-200">
                <div className="text-center">
                  <p
                    className="text-sm"
                    style={{
                      color: settings.colors.text,
                      fontFamily: settings.typography.bodyFont,
                    }}
                  >
                    © 2024 Wellness Center. All rights reserved.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
