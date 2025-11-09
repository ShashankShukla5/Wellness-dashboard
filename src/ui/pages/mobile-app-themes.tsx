import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  SmartphoneIcon,
  PaletteIcon,
  EyeIcon,
  SettingsIcon,
  DownloadIcon,
  MoreHorizontalIcon,
  EditIcon,
  ShieldCheckIcon,
  PlayIcon,
  UploadIcon,
  PlusIcon,
  StarIcon,
  CheckCircleIcon,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface AppTheme {
  id: string;
  name: string;
  version: string;
  lastSaved: string;
  status: "current" | "published" | "unpublished";
  category: "wellness" | "fitness" | "spa" | "modern" | "classic";
  thumbnail: string;
  isOptimized: boolean;
  isPremium: boolean;
  rating: number;
  downloads: number;
  description: string;
  features: string[];
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
  };
}

const appThemes: AppTheme[] = [
  {
    id: "wellness-zen",
    name: "Wellness Zen",
    version: "Version 2.1.3",
    lastSaved: "Last saved: 25 Aug 2023",
    status: "current",
    category: "wellness",
    thumbnail:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=600&fit=crop",
    isOptimized: true,
    isPremium: false,
    rating: 4.8,
    downloads: 1250,
    description:
      "A calming wellness-focused theme with earth tones and mindful design elements.",
    features: [
      "Dark mode support",
      "Accessibility optimized",
      "Animation effects",
      "Custom fonts",
    ],

    colors: {
      primary: "#059669",
      secondary: "#0f766e",
      accent: "#f59e0b",
      background: "#f8fafc",
    },
  },
  {
    id: "fitness-pro",
    name: "Fitness Pro",
    version: "Version 1.8.2",
    lastSaved: "Last saved: 10 Apr 2023",
    status: "unpublished",
    category: "fitness",
    thumbnail:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=600&fit=crop",
    isOptimized: true,
    isPremium: true,
    rating: 4.9,
    downloads: 890,
    description:
      "High-energy fitness theme with bold colors and motivational design elements.",
    features: [
      "Workout tracking UI",
      "Progress animations",
      "Social sharing",
      "Gamification",
    ],

    colors: {
      primary: "#dc2626",
      secondary: "#ea580c",
      accent: "#facc15",
      background: "#0f172a",
    },
  },
  {
    id: "spa-luxury",
    name: "Spa Luxury",
    version: "Version 1.5.1",
    lastSaved: "Last saved: 15 Mar 2023",
    status: "unpublished",
    category: "spa",
    thumbnail:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&h=600&fit=crop",
    isOptimized: false,
    isPremium: true,
    rating: 4.7,
    downloads: 654,
    description:
      "Elegant spa theme with luxurious design and premium aesthetics.",
    features: [
      "Premium animations",
      "Booking flow",
      "Membership tiers",
      "Loyalty program",
    ],

    colors: {
      primary: "#7c3aed",
      secondary: "#a855f7",
      accent: "#f472b6",
      background: "#fefce8",
    },
  },
  {
    id: "modern-minimal",
    name: "Modern Minimal",
    version: "Version 2.0.1",
    lastSaved: "Last saved: 5 Aug 2023",
    status: "unpublished",
    category: "modern",
    thumbnail:
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=600&fit=crop",
    isOptimized: true,
    isPremium: false,
    rating: 4.6,
    downloads: 2100,
    description:
      "Clean and minimal design focusing on simplicity and user experience.",
    features: [
      "Minimalist UI",
      "Fast loading",
      "Clean typography",
      "Gesture navigation",
    ],

    colors: {
      primary: "#1f2937",
      secondary: "#374151",
      accent: "#3b82f6",
      background: "#ffffff",
    },
  },
];

export default function MobileAppThemes() {
  const [themes, setThemes] = useState<AppTheme[]>(appThemes);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedTheme, setSelectedTheme] = useState<AppTheme | null>(null);
  const [customizationMode, setCustomizationMode] = useState(false);

  const currentTheme = themes.find((theme) => theme.status === "current");
  const availableThemes = themes.filter((theme) => theme.status !== "current");

  const categories = [
    { id: "all", label: "All Themes", count: themes.length },
    {
      id: "wellness",
      label: "Wellness",
      count: themes.filter((t) => t.category === "wellness").length,
    },
    {
      id: "fitness",
      label: "Fitness",
      count: themes.filter((t) => t.category === "fitness").length,
    },
    {
      id: "spa",
      label: "Spa",
      count: themes.filter((t) => t.category === "spa").length,
    },
    {
      id: "modern",
      label: "Modern",
      count: themes.filter((t) => t.category === "modern").length,
    },
  ];

  const filteredThemes =
    selectedCategory === "all"
      ? availableThemes
      : availableThemes.filter((theme) => theme.category === selectedCategory);

  const handleCustomize = (theme: AppTheme) => {
    setSelectedTheme(theme);
    setCustomizationMode(true);
  };

  const handlePublish = (theme: AppTheme) => {
    setThemes((prev) =>
      prev.map((t) => ({
        ...t,
        status:
          t.id === theme.id
            ? "current"
            : t.status === "current"
              ? "unpublished"
              : t.status,
      }))
    );
  };

  const handlePreview = (theme: AppTheme) => {
    console.log("Previewing theme:", theme.name);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "wellness":
        return "bg-green-100 text-green-700";
      case "fitness":
        return "bg-red-100 text-red-700";
      case "spa":
        return "bg-purple-100 text-purple-700";
      case "modern":
        return "bg-blue-100 text-blue-700";
      case "classic":
        return "bg-amber-100 text-amber-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  if (customizationMode && selectedTheme) {
    return (
      <div className="min-h-screen bg-slate-50">
        {/* Customization Header */}
        <div className="bg-white border-b border-slate-200">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Button
                  variant="ghost"
                  onClick={() => setCustomizationMode(false)}
                  className="mr-2"
                >
                  ← Back to Themes
                </Button>
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <PaletteIcon className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">
                    Customize {selectedTheme.name}
                  </h1>
                  <p className="text-sm text-slate-600">
                    Personalize your app theme with colors, fonts, and layout
                    options
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button variant="outline">
                  <EyeIcon className="w-4 h-4 mr-2" />
                  Preview
                </Button>
                <Button>
                  <CheckCircleIcon className="w-4 h-4 mr-2" />
                  Apply Theme
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Customization Panel */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Theme Customization</CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="colors" className="space-y-6">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="colors">Colors</TabsTrigger>
                      <TabsTrigger value="typography">Typography</TabsTrigger>
                      <TabsTrigger value="layout">Layout</TabsTrigger>
                      <TabsTrigger value="features">Features</TabsTrigger>
                    </TabsList>

                    <TabsContent value="colors" className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {Object.entries(selectedTheme.colors).map(
                          ([key, value]) => (
                            <div key={key}>
                              <Label className="text-sm font-medium capitalize">
                                {key} Color
                              </Label>
                              <div className="flex items-center space-x-3 mt-2">
                                <div
                                  className="w-10 h-10 rounded-lg border border-slate-300"
                                  style={{ backgroundColor: value }}
                                />

                                <Input
                                  type="color"
                                  value={value}
                                  className="w-20 h-10"
                                />

                                <Input value={value} className="flex-1" />
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    </TabsContent>

                    <TabsContent value="typography" className="space-y-6">
                      <div className="space-y-4">
                        <div>
                          <Label>Font Family</Label>
                          <select className="w-full mt-2 p-2 border border-slate-300 rounded-md">
                            <option>Inter (Default)</option>
                            <option>Roboto</option>
                            <option>Open Sans</option>
                            <option>Lato</option>
                          </select>
                        </div>
                        <div>
                          <Label>Font Size Scale</Label>
                          <select className="w-full mt-2 p-2 border border-slate-300 rounded-md">
                            <option>Small</option>
                            <option>Medium (Default)</option>
                            <option>Large</option>
                          </select>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="layout" className="space-y-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <Label>Bottom Navigation</Label>
                            <p className="text-sm text-slate-600">
                              Show navigation at bottom of screen
                            </p>
                          </div>
                          <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <Label>Card Shadows</Label>
                            <p className="text-sm text-slate-600">
                              Add depth with card shadows
                            </p>
                          </div>
                          <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <Label>Rounded Corners</Label>
                            <p className="text-sm text-slate-600">
                              Use rounded corners for UI elements
                            </p>
                          </div>
                          <Switch defaultChecked />
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="features" className="space-y-6">
                      <div className="space-y-4">
                        {selectedTheme.features.map((feature, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between"
                          >
                            <div>
                              <Label>{feature}</Label>
                              <p className="text-sm text-slate-600">
                                Enable {feature.toLowerCase()}
                              </p>
                            </div>
                            <Switch defaultChecked />
                          </div>
                        ))}
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>

            {/* Live Preview */}
            <div className="lg:col-span-1">
              <Card className="sticky top-6">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <SmartphoneIcon className="w-5 h-5 mr-2" />
                    Live Preview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mx-auto w-64">
                    <div className="bg-slate-900 rounded-3xl p-2">
                      <div className="bg-white rounded-2xl overflow-hidden">
                        {/* Phone Status Bar */}
                        <div className="bg-slate-900 h-6 flex items-center justify-center">
                          <div className="w-16 h-1 bg-slate-600 rounded-full"></div>
                        </div>

                        {/* App Header */}
                        <div
                          className="px-4 py-3 flex items-center justify-between"
                          style={{
                            backgroundColor: selectedTheme.colors.primary,
                          }}
                        >
                          <div className="w-8 h-8 bg-white/20 rounded-lg"></div>
                          <h1 className="text-white font-semibold">Wellness</h1>
                          <div className="w-5 h-5 bg-white/20 rounded"></div>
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
                            <div
                              className="p-3 rounded-lg text-center"
                              style={{
                                backgroundColor: `${selectedTheme.colors.primary}20`,
                              }}
                            >
                              <div className="text-xs font-medium">
                                Book Now
                              </div>
                            </div>
                            <div
                              className="p-3 rounded-lg text-center"
                              style={{
                                backgroundColor: `${selectedTheme.colors.secondary}20`,
                              }}
                            >
                              <div className="text-xs font-medium">Classes</div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <div className="text-xs font-medium text-slate-700">
                              Upcoming
                            </div>
                            <div className="bg-slate-50 p-3 rounded-lg">
                              <div className="text-xs font-medium">
                                Yoga Class
                              </div>
                              <div className="text-xs text-slate-600">
                                Today, 2:00 PM
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <PaletteIcon className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  App Themes
                </h1>
                <p className="text-sm text-slate-600">
                  Customize your mobile app's appearance and user experience
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline">
                <UploadIcon className="w-4 h-4 mr-2" />
                Upload Theme
              </Button>
              <Button variant="outline">
                <DownloadIcon className="w-4 h-4 mr-2" />
                Import Theme
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Current Theme Section */}
        {currentTheme && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-slate-900 flex items-center">
                <SmartphoneIcon className="w-5 h-5 mr-2 text-slate-600" />
                Current Theme
              </h2>
            </div>

            <Card className="mb-6 border-blue-200 bg-blue-50/50">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="relative">
                    <img
                      src={currentTheme.thumbnail}
                      alt={currentTheme.name}
                      className="w-32 h-48 object-cover rounded-lg border border-slate-200"
                    />

                    <Badge className="absolute -top-2 -right-2 bg-blue-600 hover:bg-blue-700">
                      Current
                    </Badge>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-900 mb-1">
                          {currentTheme.name}
                          {currentTheme.isOptimized && (
                            <span className="ml-2 text-sm text-blue-600">
                              (Optimized)
                            </span>
                          )}
                        </h3>
                        <p className="text-sm text-slate-600 mb-2">
                          {currentTheme.lastSaved}
                        </p>
                        <p className="text-sm text-blue-600 mb-3">
                          {currentTheme.version}
                        </p>
                        <p className="text-sm text-slate-700 mb-3">
                          {currentTheme.description}
                        </p>

                        <div className="flex items-center space-x-4 mb-3">
                          <div className="flex items-center">
                            <StarIcon className="w-4 h-4 text-yellow-400 fill-current mr-1" />

                            <span className="text-sm text-slate-600">
                              {currentTheme.rating}
                            </span>
                          </div>
                          <div className="text-sm text-slate-600">
                            {currentTheme.downloads.toLocaleString()} downloads
                          </div>
                          <Badge
                            className={getCategoryColor(currentTheme.category)}
                          >
                            {currentTheme.category}
                          </Badge>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Button
                          onClick={() => handleCustomize(currentTheme)}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          <EditIcon className="w-4 h-4 mr-2" />
                          Customize
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm">
                              <MoreHorizontalIcon className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              onClick={() => handlePreview(currentTheme)}
                            >
                              <EyeIcon className="w-4 h-4 mr-2" />
                              Preview
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <DownloadIcon className="w-4 h-4 mr-2" />
                              Export
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <SettingsIcon className="w-4 h-4 mr-2" />
                              Settings
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Theme Library */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-900">
              Theme Library
            </h3>
            <p className="text-sm text-slate-600">
              Choose from our collection of professionally designed themes
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex items-center space-x-2 mb-6 overflow-x-auto">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={
                  selectedCategory === category.id ? "default" : "outline"
                }
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className="whitespace-nowrap"
              >
                {category.label} ({category.count})
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredThemes.map((theme) => (
              <Card
                key={theme.id}
                className="hover:shadow-md transition-shadow"
              >
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="relative">
                      <img
                        src={theme.thumbnail}
                        alt={theme.name}
                        className="w-full h-48 object-cover rounded-lg border border-slate-200"
                      />

                      {theme.isOptimized && (
                        <div className="absolute top-2 left-2">
                          <ShieldCheckIcon className="w-5 h-5 text-green-600" />
                        </div>
                      )}
                      {theme.isPremium && (
                        <Badge className="absolute top-2 right-2 bg-amber-500 hover:bg-amber-600">
                          Premium
                        </Badge>
                      )}
                    </div>

                    <div>
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold text-slate-900">
                          {theme.name}
                        </h4>
                        <div className="flex items-center">
                          <StarIcon className="w-4 h-4 text-yellow-400 fill-current mr-1" />

                          <span className="text-sm text-slate-600">
                            {theme.rating}
                          </span>
                        </div>
                      </div>

                      <p className="text-sm text-slate-600 mb-2">
                        {theme.description}
                      </p>

                      <div className="flex items-center justify-between mb-3">
                        <Badge className={getCategoryColor(theme.category)}>
                          {theme.category}
                        </Badge>
                        <span className="text-xs text-slate-500">
                          {theme.downloads.toLocaleString()} downloads
                        </span>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleCustomize(theme)}
                          className="flex-1"
                        >
                          Customize
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => handlePublish(theme)}
                          className="flex-1 bg-slate-900 hover:bg-slate-800"
                        >
                          Apply
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm">
                              <MoreHorizontalIcon className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              onClick={() => handlePreview(theme)}
                            >
                              <EyeIcon className="w-4 h-4 mr-2" />
                              Preview
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <DownloadIcon className="w-4 h-4 mr-2" />
                              Download
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
