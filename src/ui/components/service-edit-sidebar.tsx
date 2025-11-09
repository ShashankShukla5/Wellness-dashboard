import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  EyeIcon,
  EyeOffIcon,
  SmartphoneIcon,
  GlobeIcon,
  MonitorIcon,
  CodeIcon,
  TrendingUpIcon,
  StarIcon,
  TagIcon,
  PlusIcon,
  XIcon,
  UsersIcon,
  MapPinIcon,
  SearchIcon,
  SettingsIcon,
} from "lucide-react";

interface ServiceEditSidebarProps {
  service: any;
  onUpdate: (field: string, value: any) => void;
}

export default function ServiceEditSidebar({
  service,
  onUpdate,
}: ServiceEditSidebarProps) {
  const [tags, setTags] = useState<string[]>(service.tags || []);
  const [newTag, setNewTag] = useState("");
  const [collections, setCollections] = useState<string[]>(
    service.collections || []
  );
  const [metafields, setMetafields] = useState(
    service.metafields || [
      { key: "skill_level", value: "Intermediate" },
      { key: "contraindications", value: "Pregnancy, recent surgery" },
    ]
  );

  const channels = [
    { id: "app", name: "Member App", icon: SmartphoneIcon, enabled: true },
    { id: "web", name: "Website", icon: GlobeIcon, enabled: true },
    { id: "kiosk", name: "Kiosk", icon: MonitorIcon, enabled: false },
    { id: "api", name: "Third-party API", icon: CodeIcon, enabled: false },
  ];

  const departments = [
    { id: "spa", name: "Spa", color: "bg-purple-100 text-purple-800" },
    { id: "fitness", name: "Fitness", color: "bg-blue-100 text-blue-800" },
    { id: "events", name: "Events", color: "bg-green-100 text-green-800" },
    {
      id: "wellness",
      name: "Wellness",
      color: "bg-orange-100 text-orange-800",
    },
  ];

  const serviceTypes = [
    { id: "treatment", name: "Treatment" },
    { id: "class", name: "Class" },
    { id: "group_class", name: "Group Class" },
    { id: "event", name: "Event" },
  ];

  const availableCollections = [
    "Relaxation",
    "Therapeutic",
    "Luxury",
    "Beginner Friendly",
    "Advanced",
    "Couples",
    "Group",
    "Seasonal",
    "Popular",
  ];

  const handleChannelToggle = (channelId: string) => {
    const updatedChannels = channels.map((channel) =>
      channel.id === channelId
        ? { ...channel, enabled: !channel.enabled }
        : channel
    );
    onUpdate("channels", updatedChannels);
  };

  const handleAddTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      const updatedTags = [...tags, newTag.trim()];
      setTags(updatedTags);
      onUpdate("tags", updatedTags);
      setNewTag("");
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    const updatedTags = tags.filter((tag) => tag !== tagToRemove);
    setTags(updatedTags);
    onUpdate("tags", updatedTags);
  };

  const handleCollectionToggle = (collection: string) => {
    const updatedCollections = collections.includes(collection)
      ? collections.filter((c) => c !== collection)
      : [...collections, collection];

    setCollections(updatedCollections);
    onUpdate("collections", updatedCollections);
  };

  const handleMetafieldChange = (
    index: number,
    field: string,
    value: string
  ) => {
    const updatedMetafields = metafields.map((meta: any, i: number) =>
      i === index ? { ...meta, [field]: value } : meta
    );
    setMetafields(updatedMetafields);
    onUpdate("metafields", updatedMetafields);
  };

  const addMetafield = () => {
    const newMetafield = { key: "", value: "" };
    const updatedMetafields = [...metafields, newMetafield];
    setMetafields(updatedMetafields);
    onUpdate("metafields", updatedMetafields);
  };

  const removeMetafield = (index: number) => {
    const updatedMetafields = metafields.filter(
      (_: any, i: number) => i !== index
    );
    setMetafields(updatedMetafields);
    onUpdate("metafields", updatedMetafields);
  };

  return (
    <div className="space-y-6">
      {/* Status Card */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium">Status</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Select
            value={service.status || "draft"}
            onValueChange={(value) => onUpdate("status", value)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="draft">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mr-2" />
                  Draft
                </div>
              </SelectItem>
              <SelectItem value="active">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                  Active
                </div>
              </SelectItem>
              <SelectItem value="archived">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-gray-500 rounded-full mr-2" />
                  Archived
                </div>
              </SelectItem>
            </SelectContent>
          </Select>

          <div className="text-xs text-slate-500">
            {service.status === "draft" &&
              "Service is not visible to customers"}
            {service.status === "active" && "Service is live and bookable"}
            {service.status === "archived" &&
              "Service is hidden but data is preserved"}
          </div>
        </CardContent>
      </Card>

      {/* Publishing Channels */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium">Publishing</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {channels.map((channel) => {
            const IconComponent = channel.icon;
            return (
              <div
                key={channel.id}
                className="flex items-center justify-between"
              >
                <div className="flex items-center space-x-2">
                  <IconComponent className="w-4 h-4 text-slate-400" />

                  <span className="text-sm">{channel.name}</span>
                </div>
                <Switch
                  checked={channel.enabled}
                  onCheckedChange={() => handleChannelToggle(channel.id)}
                  size="sm"
                />
              </div>
            );
          })}

          <div className="text-xs text-slate-500 pt-2 border-t">
            Control where this service appears for booking
          </div>
        </CardContent>
      </Card>

      {/* Sales Snapshot */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium">
            Sales (Last 30 Days)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <div className="text-slate-500">Bookings</div>
              <div className="font-medium">
                {service.bookingStats?.thisWeek || 0}
              </div>
            </div>
            <div>
              <div className="text-slate-500">Revenue</div>
              <div className="font-medium">
                ${service.revenue?.thisMonth?.toLocaleString() || 0}
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <div className="flex items-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <StarIcon
                  key={star}
                  className={`w-3 h-3 ${
                    star <= (service.rating || 0)
                      ? "text-yellow-400 fill-current"
                      : "text-slate-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-slate-600">
              {service.rating || 0} ({service.reviewCount || 0})
            </span>
          </div>

          <Button variant="outline" size="sm" className="w-full">
            <TrendingUpIcon className="w-4 h-4 mr-2" />
            View Analytics
          </Button>
        </CardContent>
      </Card>

      {/* Service Organization */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium">Organization</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Service Type
            </label>
            <Select
              value={service.type || "treatment"}
              onValueChange={(value) => onUpdate("type", value)}
            >
              <SelectTrigger className="h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {serviceTypes.map((type) => (
                  <SelectItem key={type.id} value={type.id}>
                    {type.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Department
            </label>
            <Select
              value={service.category || "spa"}
              onValueChange={(value) => onUpdate("category", value)}
            >
              <SelectTrigger className="h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {departments.map((dept) => (
                  <SelectItem key={dept.id} value={dept.id}>
                    <Badge className={dept.color}>{dept.name}</Badge>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Vendor/Provider
            </label>
            <Input
              placeholder="Optional"
              className="h-8"
              defaultValue={service.vendor}
              onChange={(e) => onUpdate("vendor", e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Staff & Resources */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium">
            Staff & Resources
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Eligible Staff
            </label>
            <div className="flex items-center space-x-2 text-sm">
              <UsersIcon className="w-4 h-4 text-slate-400" />

              <span>{service.practitioner || "Not assigned"}</span>
            </div>
            <Button variant="outline" size="sm" className="w-full mt-2">
              <PlusIcon className="w-4 h-4 mr-2" />
              Assign Staff
            </Button>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Default Room
            </label>
            <div className="flex items-center space-x-2 text-sm">
              <MapPinIcon className="w-4 h-4 text-slate-400" />

              <span>{service.roomRequired || "Not assigned"}</span>
            </div>
            <Button variant="outline" size="sm" className="w-full mt-2">
              <PlusIcon className="w-4 h-4 mr-2" />
              Assign Room
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Collections */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium">Collections</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex flex-wrap gap-1">
            {availableCollections.map((collection) => (
              <Button
                key={collection}
                variant={
                  collections.includes(collection) ? "default" : "outline"
                }
                size="sm"
                onClick={() => handleCollectionToggle(collection)}
                className="h-6 text-xs"
              >
                {collection}
              </Button>
            ))}
          </div>

          <div className="text-xs text-slate-500">
            Group services for easier discovery and marketing
          </div>
        </CardContent>
      </Card>

      {/* Tags */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium">Tags</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex flex-wrap gap-1">
            {tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleRemoveTag(tag)}
                  className="h-4 w-4 p-0 ml-1 hover:bg-transparent"
                >
                  <XIcon className="w-3 h-3" />
                </Button>
              </Badge>
            ))}
          </div>

          <div className="flex space-x-2">
            <Input
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAddTag()}
              placeholder="Add tag..."
              className="h-8 text-xs"
            />

            <Button onClick={handleAddTag} size="sm" disabled={!newTag.trim()}>
              <PlusIcon className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* SEO */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium flex items-center">
            <SearchIcon className="w-4 h-4 mr-2" />
            Search Listing
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Page Title
            </label>
            <Input
              defaultValue={service.title}
              className="h-8 text-xs"
              onChange={(e) => onUpdate("seo.title", e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Meta Description
            </label>
            <Textarea
              defaultValue={service.description}
              rows={2}
              className="text-xs resize-none"
              onChange={(e) => onUpdate("seo.description", e.target.value)}
            />
          </div>

          <div className="text-xs text-slate-500">
            URL: /services/
            {service.title?.toLowerCase().replace(/\s+/g, "-") || "new-service"}
          </div>
        </CardContent>
      </Card>

      {/* Metafields */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-medium">Custom Fields</CardTitle>
            <Button onClick={addMetafield} size="sm" variant="outline">
              <PlusIcon className="w-3 h-3" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {metafields.map((field: any, index: number) => (
            <div
              key={index}
              className="space-y-2 p-2 border border-slate-200 rounded"
            >
              <div className="flex items-center justify-between">
                <Input
                  value={field.key}
                  onChange={(e) =>
                    handleMetafieldChange(index, "key", e.target.value)
                  }
                  placeholder="Field name"
                  className="h-7 text-xs"
                />

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeMetafield(index)}
                  className="h-6 w-6 p-0 text-red-600"
                >
                  <XIcon className="w-3 h-3" />
                </Button>
              </div>
              <Input
                value={field.value}
                onChange={(e) =>
                  handleMetafieldChange(index, "value", e.target.value)
                }
                placeholder="Value"
                className="h-7 text-xs"
              />
            </div>
          ))}

          {metafields.length === 0 && (
            <div className="text-center py-4 text-xs text-slate-500">
              No custom fields added
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
