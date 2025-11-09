import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  EyeIcon,
  SettingsIcon,
  DownloadIcon,
  MoreHorizontalIcon,
  LockIcon,
  UnlockIcon,
  PaletteIcon,
  GlobeIcon,
  ShieldCheckIcon,
  EditIcon,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Theme {
  id: string;
  name: string;
  version: string;
  lastSaved: string;
  status: "current" | "published" | "unpublished";
  isPasswordProtected: boolean;
  thumbnail: string;
  isOptimized: boolean;
}

const themes: Theme[] = [
  {
    id: "wellness-pro",
    name: "Wellness Pro V2.1",
    version: "Version 2.1.3 available",
    lastSaved: "Last saved: 25 Aug 2023",
    status: "current",
    isPasswordProtected: true,
    thumbnail:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
    isOptimized: true,
  },
  {
    id: "fitness-modern",
    name: "Fitness Modern",
    version: "Version 1.8.2 available",
    lastSaved: "Last saved: 10 Apr 2023",
    status: "unpublished",
    isPasswordProtected: false,
    thumbnail:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop",
    isOptimized: true,
  },
  {
    id: "spa-luxury",
    name: "Spa Luxury",
    version: "Version 1.5.1 available",
    lastSaved: "Last saved: 15 Mar 2023",
    status: "unpublished",
    isPasswordProtected: false,
    thumbnail:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&h=300&fit=crop",
    isOptimized: false,
  },
];

export default function OnlineStoreChannel() {
  const [selectedTheme, setSelectedTheme] = useState<Theme | null>(null);

  const handleCustomize = (theme: Theme) => {
    console.log("Customizing theme:", theme.name);
  };

  const handlePublish = (theme: Theme) => {
    console.log("Publishing theme:", theme.name);
  };

  const handleViewStore = () => {
    window.open("https://your-wellness-center.com", "_blank");
  };

  const handleEditPassword = () => {
    console.log("Edit password protection");
  };

  const handleRemovePassword = () => {
    console.log("Remove password protection");
  };

  const currentTheme = themes.find((theme) => theme.status === "current");

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                <GlobeIcon className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  Online Store
                </h1>
                <p className="text-sm text-slate-600">
                  Manage your wellness center's online presence
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" onClick={handleViewStore}>
                <EyeIcon className="w-4 h-4 mr-2" />
                View your store
              </Button>
              <Button variant="outline">
                <DownloadIcon className="w-4 h-4 mr-2" />
                Import theme
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Current Theme Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-slate-900 flex items-center">
              <PaletteIcon className="w-5 h-5 mr-2 text-slate-600" />
              Themes
            </h2>
          </div>

          {currentTheme && (
            <Card className="mb-6 border-emerald-200 bg-emerald-50/50">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="relative">
                    <img
                      src={currentTheme.thumbnail}
                      alt={currentTheme.name}
                      className="w-32 h-24 object-cover rounded-lg border border-slate-200"
                    />

                    <Badge className="absolute -top-2 -right-2 bg-emerald-600 hover:bg-emerald-700">
                      Current theme
                    </Badge>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-900 mb-1">
                          {currentTheme.name}
                          {currentTheme.isOptimized && (
                            <span className="ml-2 text-sm text-emerald-600">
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

                        {currentTheme.isPasswordProtected && (
                          <div className="flex items-center space-x-2 mb-3">
                            <div className="flex items-center px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm">
                              <LockIcon className="w-4 h-4 mr-1" />
                              Password protected
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={handleEditPassword}
                              className="text-blue-600 hover:text-blue-700"
                            >
                              Edit password
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={handleRemovePassword}
                              className="text-red-600 hover:text-red-700"
                            >
                              Remove password
                            </Button>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center space-x-2">
                        <Button
                          onClick={() => handleCustomize(currentTheme)}
                          className="bg-emerald-600 hover:bg-emerald-700"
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
                            <DropdownMenuItem>
                              <EyeIcon className="w-4 h-4 mr-2" />
                              Preview
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <DownloadIcon className="w-4 h-4 mr-2" />
                              Download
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
          )}
        </div>

        {/* Theme Library */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900">
              Theme library
            </h3>
            <p className="text-sm text-slate-600">
              These themes are only visible to you. You can switch to another
              theme by publishing it to your store.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {themes
              .filter((theme) => theme.status !== "current")
              .map((theme) => (
                <Card
                  key={theme.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="relative">
                        <img
                          src={theme.thumbnail}
                          alt={theme.name}
                          className="w-32 h-24 object-cover rounded-lg border border-slate-200"
                        />

                        {theme.isOptimized && (
                          <div className="absolute -top-2 -right-2">
                            <ShieldCheckIcon className="w-5 h-5 text-emerald-600" />
                          </div>
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-semibold text-slate-900 mb-1">
                              {theme.name}
                              {theme.isOptimized && (
                                <span className="ml-2 text-sm text-emerald-600">
                                  (Optimized)
                                </span>
                              )}
                            </h4>
                            <p className="text-sm text-slate-600 mb-2">
                              {theme.lastSaved}
                            </p>
                            <p className="text-sm text-blue-600">
                              {theme.version}
                            </p>
                          </div>

                          <div className="flex items-center space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleCustomize(theme)}
                            >
                              Customize
                            </Button>
                            <Button
                              size="sm"
                              onClick={() => handlePublish(theme)}
                              className="bg-slate-900 hover:bg-slate-800"
                            >
                              Publish
                            </Button>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="outline" size="sm">
                                  <MoreHorizontalIcon className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <EyeIcon className="w-4 h-4 mr-2" />
                                  Preview
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <DownloadIcon className="w-4 h-4 mr-2" />
                                  Download
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-red-600">
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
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
