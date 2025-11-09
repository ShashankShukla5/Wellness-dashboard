import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  PlugIcon,
  KeyIcon,
  RefreshCwIcon,
  CheckCircleIcon,
  XCircleIcon,
  AlertCircleIcon,
  CopyIcon,
  ExternalLinkIcon,
  SettingsIcon,
  DatabaseIcon,
  ArrowRightLeftIcon,
  FileTextIcon,
  PlayIcon,
  PauseIcon,
  EyeIcon,
  DownloadIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface IntegrationStatus {
  isActive: boolean;
  lastSync: string;
  totalRequests: number;
  successRate: number;
  errors: number;
}

interface APIEndpoint {
  id: string;
  name: string;
  method: string;
  endpoint: string;
  description: string;
  isEnabled: boolean;
  lastUsed?: string;
}

interface DataSyncSetting {
  id: string;
  name: string;
  description: string;
  direction: "push" | "pull" | "bidirectional";
  isEnabled: boolean;
  frequency: string;
  lastSync?: string;
}

export default function CustomChannel() {
  const [integrationStatus, setIntegrationStatus] = useState<IntegrationStatus>(
    {
      isActive: false,
      lastSync: "2024-01-15 14:30:00",
      totalRequests: 1247,
      successRate: 98.5,
      errors: 3,
    }
  );

  const [apiKey, setApiKey] = useState("sk_live_51H7...");
  const [webhookUrl, setWebhookUrl] = useState(
    "https://your-app.com/webhooks/nuera"
  );
  const [isGeneratingKey, setIsGeneratingKey] = useState(false);

  const apiEndpoints: APIEndpoint[] = [
    {
      id: "services",
      name: "Services & Classes",
      method: "GET",
      endpoint: "/api/v1/services",
      description: "Retrieve available services, classes, and treatments",
      isEnabled: true,
      lastUsed: "2 hours ago",
    },
    {
      id: "availability",
      name: "Booking Availability",
      method: "GET",
      endpoint: "/api/v1/availability",
      description: "Get real-time availability for services and practitioners",
      isEnabled: true,
      lastUsed: "5 minutes ago",
    },
    {
      id: "members",
      name: "Member Profiles",
      method: "GET",
      endpoint: "/api/v1/members",
      description: "Access member information and profiles",
      isEnabled: true,
      lastUsed: "1 hour ago",
    },
    {
      id: "bookings",
      name: "Create Booking",
      method: "POST",
      endpoint: "/api/v1/bookings",
      description: "Create new bookings from your platform",
      isEnabled: true,
      lastUsed: "30 minutes ago",
    },
    {
      id: "member-updates",
      name: "Member Updates",
      method: "PUT",
      endpoint: "/api/v1/members/:id",
      description: "Update member preferences and profile information",
      isEnabled: false,
    },
  ];

  const dataSyncSettings: DataSyncSetting[] = [
    {
      id: "services-push",
      name: "Services Data",
      description:
        "Push service catalog, pricing, and availability to your platform",
      direction: "push",
      isEnabled: true,
      frequency: "Real-time",
      lastSync: "2 minutes ago",
    },
    {
      id: "bookings-pull",
      name: "Booking Events",
      description: "Receive new bookings and cancellations from your platform",
      direction: "pull",
      isEnabled: true,
      frequency: "Real-time",
      lastSync: "5 minutes ago",
    },
    {
      id: "member-sync",
      name: "Member Profiles",
      description: "Sync member data bidirectionally between platforms",
      direction: "bidirectional",
      isEnabled: true,
      frequency: "Every 15 minutes",
      lastSync: "12 minutes ago",
    },
    {
      id: "analytics-push",
      name: "Analytics Data",
      description: "Push booking analytics and insights to your platform",
      direction: "push",
      isEnabled: false,
      frequency: "Daily",
    },
  ];

  const recentLogs = [
    {
      id: "1",
      timestamp: "2024-01-15 15:45:23",
      type: "success",
      action: "Booking Created",
      details: "New booking for Sarah Johnson - Deep Tissue Massage",
      endpoint: "/api/v1/bookings",
    },
    {
      id: "2",
      timestamp: "2024-01-15 15:42:10",
      type: "success",
      action: "Member Updated",
      details: "Profile preferences updated for John Smith",
      endpoint: "/api/v1/members/12345",
    },
    {
      id: "3",
      timestamp: "2024-01-15 15:38:45",
      type: "error",
      action: "Sync Failed",
      details: "Service availability sync failed - Rate limit exceeded",
      endpoint: "/api/v1/availability",
    },
    {
      id: "4",
      timestamp: "2024-01-15 15:35:12",
      type: "success",
      action: "Data Sync",
      details: "Member profiles synchronized successfully (247 records)",
      endpoint: "/api/v1/members",
    },
  ];

  const handleToggleIntegration = () => {
    setIntegrationStatus((prev) => ({
      ...prev,
      isActive: !prev.isActive,
    }));
  };

  const handleGenerateApiKey = () => {
    setIsGeneratingKey(true);
    setTimeout(() => {
      setApiKey(`sk_live_${Math.random().toString(36).substring(2, 15)}...`);
      setIsGeneratingKey(false);
    }, 1000);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const getStatusIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircleIcon className="w-4 h-4 text-green-600" />;

      case "error":
        return <XCircleIcon className="w-4 h-4 text-red-600" />;

      case "warning":
        return <AlertCircleIcon className="w-4 h-4 text-amber-600" />;

      default:
        return <AlertCircleIcon className="w-4 h-4 text-gray-600" />;
    }
  };

  const getDirectionIcon = (direction: string) => {
    switch (direction) {
      case "push":
        return (
          <ArrowRightLeftIcon className="w-4 h-4 rotate-90 text-blue-600" />
        );

      case "pull":
        return (
          <ArrowRightLeftIcon className="w-4 h-4 -rotate-90 text-green-600" />
        );

      case "bidirectional":
        return <ArrowRightLeftIcon className="w-4 h-4 text-purple-600" />;

      default:
        return <ArrowRightLeftIcon className="w-4 h-4 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-6 bg-slate-50 min-h-screen -m-6 p-6">
      {/* Header Section */}
      <div className="bg-white rounded-xl border border-slate-200/60 p-6 shadow-sm">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
              <PlugIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Custom Channel
              </h1>
              <p className="text-slate-600 mt-1">
                Integrate with your existing app or website without replacing
                your digital infrastructure
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Badge
              variant={integrationStatus.isActive ? "default" : "secondary"}
              className={cn(
                "px-3 py-1",
                integrationStatus.isActive
                  ? "bg-green-100 text-green-700 border-green-200"
                  : "bg-gray-100 text-gray-700 border-gray-200"
              )}
            >
              {integrationStatus.isActive ? "Active" : "Inactive"}
            </Badge>
            <Button
              onClick={handleToggleIntegration}
              variant={integrationStatus.isActive ? "outline" : "default"}
              className={cn(
                "rounded-xl font-medium",
                integrationStatus.isActive
                  ? "border-red-200 text-red-700 hover:bg-red-50"
                  : "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
              )}
            >
              {integrationStatus.isActive ? (
                <>
                  <PauseIcon className="w-4 h-4 mr-2" />
                  Disable Integration
                </>
              ) : (
                <>
                  <PlayIcon className="w-4 h-4 mr-2" />
                  Enable Integration
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
          <Card className="bg-white border-slate-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Total Requests</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {integrationStatus.totalRequests.toLocaleString()}
                  </p>
                </div>
                <DatabaseIcon className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-slate-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Success Rate</p>
                  <p className="text-2xl font-bold text-green-600">
                    {integrationStatus.successRate}%
                  </p>
                </div>
                <CheckCircleIcon className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-slate-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Errors</p>
                  <p className="text-2xl font-bold text-red-600">
                    {integrationStatus.errors}
                  </p>
                </div>
                <XCircleIcon className="w-8 h-8 text-red-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-slate-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Last Sync</p>
                  <p className="text-sm font-medium text-slate-900">
                    {integrationStatus.lastSync}
                  </p>
                </div>
                <RefreshCwIcon className="w-8 h-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Configuration Tabs */}
      <Tabs defaultValue="api-config" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-white border border-slate-200">
          <TabsTrigger value="api-config">API Configuration</TabsTrigger>
          <TabsTrigger value="data-sync">Data Sync</TabsTrigger>
          <TabsTrigger value="endpoints">API Endpoints</TabsTrigger>
          <TabsTrigger value="logs">Integration Logs</TabsTrigger>
        </TabsList>

        {/* API Configuration */}
        <TabsContent value="api-config" className="space-y-6">
          <Card className="bg-white border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <KeyIcon className="w-5 h-5" />

                <span>API Authentication</span>
              </CardTitle>
              <CardDescription>
                Configure your API keys and authentication settings for secure
                integration
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="api-key">API Key</Label>
                <div className="flex space-x-2">
                  <Input
                    id="api-key"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    type="password"
                    className="flex-1"
                  />

                  <Button
                    variant="outline"
                    onClick={() => copyToClipboard(apiKey)}
                    className="px-3"
                  >
                    <CopyIcon className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleGenerateApiKey}
                    disabled={isGeneratingKey}
                    className="px-3"
                  >
                    {isGeneratingKey ? (
                      <RefreshCwIcon className="w-4 h-4 animate-spin" />
                    ) : (
                      <RefreshCwIcon className="w-4 h-4" />
                    )}
                  </Button>
                </div>
                <p className="text-sm text-slate-600">
                  Keep your API key secure and never share it publicly
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="webhook-url">Webhook URL</Label>
                <div className="flex space-x-2">
                  <Input
                    id="webhook-url"
                    value={webhookUrl}
                    onChange={(e) => setWebhookUrl(e.target.value)}
                    placeholder="https://your-app.com/webhooks/nuera"
                    className="flex-1"
                  />

                  <Button variant="outline" className="px-3">
                    <ExternalLinkIcon className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-sm text-slate-600">
                  We'll send real-time updates to this endpoint
                </p>
              </div>

              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                <div>
                  <h4 className="font-medium text-slate-900">Rate Limiting</h4>
                  <p className="text-sm text-slate-600">
                    1000 requests per hour
                  </p>
                </div>
                <Badge variant="outline">Standard Plan</Badge>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Data Sync Settings */}
        <TabsContent value="data-sync" className="space-y-6">
          <Card className="bg-white border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle>Data Synchronization</CardTitle>
              <CardDescription>
                Configure what data to sync between your platform and Nuera
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {dataSyncSettings.map((setting) => (
                  <div
                    key={setting.id}
                    className="flex items-center justify-between p-4 border border-slate-200 rounded-lg bg-white"
                  >
                    <div className="flex items-center space-x-4">
                      {getDirectionIcon(setting.direction)}
                      <div>
                        <h4 className="font-medium text-slate-900">
                          {setting.name}
                        </h4>
                        <p className="text-sm text-slate-600">
                          {setting.description}
                        </p>
                        <div className="flex items-center space-x-4 mt-1">
                          <span className="text-xs text-slate-500">
                            Frequency: {setting.frequency}
                          </span>
                          {setting.lastSync && (
                            <span className="text-xs text-slate-500">
                              Last sync: {setting.lastSync}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <Switch
                      checked={setting.isEnabled}
                      onCheckedChange={() => {
                        // Handle toggle
                      }}
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* API Endpoints */}
        <TabsContent value="endpoints" className="space-y-6">
          <Card className="bg-white border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle>Available API Endpoints</CardTitle>
              <CardDescription>
                Manage which API endpoints are available for your integration
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {apiEndpoints.map((endpoint) => (
                  <div
                    key={endpoint.id}
                    className="flex items-center justify-between p-4 border border-slate-200 rounded-lg bg-white"
                  >
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-xs",
                            endpoint.method === "GET"
                              ? "border-green-200 text-green-700"
                              : endpoint.method === "POST"
                                ? "border-blue-200 text-blue-700"
                                : "border-amber-200 text-amber-700"
                          )}
                        >
                          {endpoint.method}
                        </Badge>
                        <code className="text-sm font-mono text-slate-700">
                          {endpoint.endpoint}
                        </code>
                      </div>
                      <h4 className="font-medium text-slate-900">
                        {endpoint.name}
                      </h4>
                      <p className="text-sm text-slate-600">
                        {endpoint.description}
                      </p>
                      {endpoint.lastUsed && (
                        <p className="text-xs text-slate-500 mt-1">
                          Last used: {endpoint.lastUsed}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <EyeIcon className="w-4 h-4" />
                      </Button>
                      <Switch
                        checked={endpoint.isEnabled}
                        onCheckedChange={() => {
                          // Handle toggle
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Integration Logs */}
        <TabsContent value="logs" className="space-y-6">
          <Card className="bg-white border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Integration Logs</span>
                <Button variant="outline" size="sm">
                  <DownloadIcon className="w-4 h-4 mr-2" />
                  Export Logs
                </Button>
              </CardTitle>
              <CardDescription>
                Monitor all API requests and integration activities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentLogs.map((log) => (
                  <div
                    key={log.id}
                    className="flex items-start space-x-3 p-3 border border-slate-200 rounded-lg bg-white"
                  >
                    {getStatusIcon(log.type)}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-slate-900">
                          {log.action}
                        </h4>
                        <span className="text-xs text-slate-500">
                          {log.timestamp}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 mt-1">
                        {log.details}
                      </p>
                      <code className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded mt-1 inline-block">
                        {log.endpoint}
                      </code>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
