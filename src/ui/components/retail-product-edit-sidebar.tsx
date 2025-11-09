import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  CheckCircleIcon,
  XCircleIcon,
  EyeIcon,
  TagIcon,
  PlusIcon,
  ExternalLinkIcon,
  TrendingUpIcon,
  StarIcon,
} from "lucide-react";

interface ProductData {
  id: string;
  title: string;
  status: string;
  category: string;
  department: string;
  vendor: string;
  tags: string[];
  collections: string[];
  publishingChannels: {
    memberApp: boolean;
    webStore: boolean;
    pos: boolean;
    thirdParty: boolean;
  };
  seo: {
    title: string;
    description: string;
    handle: string;
  };
  metafields: { [key: string]: string };
  salesData?: {
    unitsSold: number;
    revenue: number;
    margin: number;
  };
  rating?: number;
  reviewCount?: number;
}

interface RetailProductEditSidebarProps {
  product: ProductData;
  onUpdate: (field: string, value: any) => void;
}

const productTypes = [
  "Apparel",
  "Equipment",
  "Supplements",
  "Skincare",
  "Accessories",
  "Other",
];

const departments = ["Fitness", "Spa", "Multi", "Other"];

const availableCollections = [
  "Popular",
  "New Arrivals",
  "Sale Items",
  "Gift Items",
  "Seasonal",
  "Premium",
  "Member Exclusive",
];

const statusConfig = {
  active: {
    label: "Active",
    color: "text-green-700 bg-green-100",
    icon: CheckCircleIcon,
  },
  draft: {
    label: "Draft",
    color: "text-yellow-700 bg-yellow-100",
    icon: EyeIcon,
  },
  archived: {
    label: "Archived",
    color: "text-gray-700 bg-gray-100",
    icon: XCircleIcon,
  },
};

export default function RetailProductEditSidebar({
  product,
  onUpdate,
}: RetailProductEditSidebarProps) {
  const [newTag, setNewTag] = useState("");
  const [newMetafield, setNewMetafield] = useState({ key: "", value: "" });

  const handleAddTag = () => {
    if (newTag.trim() && !product.tags.includes(newTag.trim())) {
      onUpdate("tags", [...product.tags, newTag.trim()]);
      setNewTag("");
    }
  };

  const handleRemoveTag = (tag: string) => {
    onUpdate(
      "tags",
      product.tags.filter((t) => t !== tag)
    );
  };

  const handleToggleCollection = (collection: string) => {
    const isSelected = product.collections.includes(collection);
    if (isSelected) {
      onUpdate(
        "collections",
        product.collections.filter((c) => c !== collection)
      );
    } else {
      onUpdate("collections", [...product.collections, collection]);
    }
  };

  const handleChannelToggle = (channel: string, enabled: boolean) => {
    onUpdate("publishingChannels", {
      ...product.publishingChannels,
      [channel]: enabled,
    });
  };

  const handleSeoUpdate = (field: string, value: string) => {
    onUpdate("seo", {
      ...product.seo,
      [field]: value,
    });
  };

  const handleAddMetafield = () => {
    if (newMetafield.key.trim() && newMetafield.value.trim()) {
      onUpdate("metafields", {
        ...product.metafields,
        [newMetafield.key]: newMetafield.value,
      });
      setNewMetafield({ key: "", value: "" });
    }
  };

  const handleRemoveMetafield = (key: string) => {
    const updatedMetafields = { ...product.metafields };
    delete updatedMetafields[key];
    onUpdate("metafields", updatedMetafields);
  };

  const currentStatus =
    statusConfig[product.status as keyof typeof statusConfig];
  const StatusIcon = currentStatus?.icon || CheckCircleIcon;

  return (
    <div className="space-y-6">
      {/* Status */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Status</CardTitle>
        </CardHeader>
        <CardContent>
          <Select
            value={product.status}
            onValueChange={(value) => onUpdate("status", value)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(statusConfig).map(([key, config]) => {
                const Icon = config.icon;
                return (
                  <SelectItem key={key} value={key}>
                    <div className="flex items-center">
                      <Icon className="w-4 h-4 mr-2" />

                      {config.label}
                    </div>
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>

          <div className={`mt-3 p-2 rounded-lg ${currentStatus?.color}`}>
            <div className="flex items-center text-sm font-medium">
              <StatusIcon className="w-4 h-4 mr-2" />

              {currentStatus?.label}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Publishing */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Publishing</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-sm">Member App</div>
                <div className="text-xs text-slate-600">
                  Mobile app visibility
                </div>
              </div>
              <Switch
                checked={product.publishingChannels.memberApp}
                onCheckedChange={(checked) =>
                  handleChannelToggle("memberApp", checked)
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-sm">Web Store</div>
                <div className="text-xs text-slate-600">
                  Online store visibility
                </div>
              </div>
              <Switch
                checked={product.publishingChannels.webStore}
                onCheckedChange={(checked) =>
                  handleChannelToggle("webStore", checked)
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-sm">Point of Sale</div>
                <div className="text-xs text-slate-600">In-person sales</div>
              </div>
              <Switch
                checked={product.publishingChannels.pos}
                onCheckedChange={(checked) =>
                  handleChannelToggle("pos", checked)
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-sm">Third-party</div>
                <div className="text-xs text-slate-600">
                  External marketplaces
                </div>
              </div>
              <Switch
                checked={product.publishingChannels.thirdParty}
                onCheckedChange={(checked) =>
                  handleChannelToggle("thirdParty", checked)
                }
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sales Snapshot */}
      {product.salesData && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center">
              Sales
              <Button
                variant="ghost"
                size="sm"
                className="ml-auto h-6 px-2 text-xs"
              >
                <ExternalLinkIcon className="w-3 h-3 mr-1" />
                View analytics
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Last 30 days</span>
              <TrendingUpIcon className="w-4 h-4 text-green-600" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-slate-600">Units sold:</span>
                <span className="font-medium">
                  {product.salesData.unitsSold}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600">Revenue:</span>
                <span className="font-medium">
                  ${product.salesData.revenue.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600">Margin:</span>
                <span className="font-medium text-green-600">
                  {product.salesData.margin}%
                </span>
              </div>
            </div>

            {product.rating && (
              <div className="pt-2 border-t border-slate-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <StarIcon className="w-4 h-4 text-yellow-500 fill-current" />

                    <span className="ml-1 font-medium">{product.rating}</span>
                  </div>
                  <span className="text-sm text-slate-600">
                    {product.reviewCount} reviews
                  </span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Product Organization */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Product organization</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="product-type" className="text-sm">
              Product type
            </Label>
            <Select
              value={product.category}
              onValueChange={(value) => onUpdate("category", value)}
            >
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {productTypes.map((type) => (
                  <SelectItem key={type} value={type.toLowerCase()}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="department" className="text-sm">
              Department
            </Label>
            <Select
              value={product.department}
              onValueChange={(value) => onUpdate("department", value)}
            >
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {departments.map((dept) => (
                  <SelectItem key={dept} value={dept.toLowerCase()}>
                    {dept}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="vendor" className="text-sm">
              Vendor/Brand
            </Label>
            <Input
              id="vendor"
              value={product.vendor}
              onChange={(e) => onUpdate("vendor", e.target.value)}
              placeholder="e.g., Lululemon, Nuera Wellness"
              className="mt-1"
            />
          </div>

          <div>
            <Label className="text-sm">Collections</Label>
            <div className="mt-2 space-y-2">
              {availableCollections.map((collection) => (
                <div key={collection} className="flex items-center space-x-2">
                  <Switch
                    id={`collection-${collection}`}
                    checked={product.collections.includes(collection)}
                    onCheckedChange={() => handleToggleCollection(collection)}
                  />

                  <Label
                    htmlFor={`collection-${collection}`}
                    className="text-sm cursor-pointer"
                  >
                    {collection}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tags */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center">
            <TagIcon className="w-4 h-4 mr-2" />
            Tags
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex space-x-2">
            <Input
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              placeholder="Add a tag"
              onKeyDown={(e) => e.key === "Enter" && handleAddTag()}
              className="flex-1"
            />

            <Button
              onClick={handleAddTag}
              variant="outline"
              size="sm"
              disabled={!newTag.trim()}
            >
              <PlusIcon className="w-4 h-4" />
            </Button>
          </div>

          {product.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="cursor-pointer hover:bg-red-100 hover:text-red-800"
                  onClick={() => handleRemoveTag(tag)}
                >
                  {tag} ×
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* SEO */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Search engine listing</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="seo-title" className="text-sm">
              Page title
            </Label>
            <Input
              id="seo-title"
              value={product.seo.title}
              onChange={(e) => handleSeoUpdate("title", e.target.value)}
              placeholder={product.title}
              className="mt-1"
            />

            <p className="text-xs text-slate-600 mt-1">
              {product.seo.title.length}/70 characters
            </p>
          </div>

          <div>
            <Label htmlFor="seo-description" className="text-sm">
              Meta description
            </Label>
            <Textarea
              id="seo-description"
              value={product.seo.description}
              onChange={(e) => handleSeoUpdate("description", e.target.value)}
              placeholder="Brief description for search engines"
              className="mt-1"
              rows={3}
            />

            <p className="text-xs text-slate-600 mt-1">
              {product.seo.description.length}/160 characters
            </p>
          </div>

          <div>
            <Label htmlFor="seo-handle" className="text-sm">
              URL handle
            </Label>
            <div className="mt-1 flex">
              <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-slate-300 bg-slate-50 text-slate-500 text-sm">
                /products/
              </span>
              <Input
                id="seo-handle"
                value={product.seo.handle}
                onChange={(e) => handleSeoUpdate("handle", e.target.value)}
                className="rounded-l-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Metafields */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Metafields</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Input
              value={newMetafield.key}
              onChange={(e) =>
                setNewMetafield({ ...newMetafield, key: e.target.value })
              }
              placeholder="Field name (e.g., expiry_date)"
            />

            <Input
              value={newMetafield.value}
              onChange={(e) =>
                setNewMetafield({ ...newMetafield, value: e.target.value })
              }
              placeholder="Field value"
            />

            <Button
              onClick={handleAddMetafield}
              variant="outline"
              size="sm"
              disabled={!newMetafield.key.trim() || !newMetafield.value.trim()}
              className="w-full"
            >
              <PlusIcon className="w-4 h-4 mr-2" />
              Add metafield
            </Button>
          </div>

          {Object.entries(product.metafields).length > 0 && (
            <div className="space-y-2">
              {Object.entries(product.metafields).map(([key, value]) => (
                <div
                  key={key}
                  className="flex items-center justify-between p-2 bg-slate-50 rounded border"
                >
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-slate-900 truncate">
                      {key}
                    </div>
                    <div className="text-xs text-slate-600 truncate">
                      {value}
                    </div>
                  </div>
                  <Button
                    onClick={() => handleRemoveMetafield(key)}
                    variant="ghost"
                    size="sm"
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    ×
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
