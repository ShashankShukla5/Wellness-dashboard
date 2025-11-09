import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  PackageIcon,
  ImageIcon,
  TagIcon,
  DollarSignIcon,
  WarehouseIcon,
  PlusIcon,
  XIcon,
  SettingsIcon,
  SearchIcon,
} from "lucide-react";
import RetailProductEditHeader from "@/ui/components/retail-product-edit-header";
import RetailProductEditMedia from "@/ui/components/retail-product-edit-media";
import RetailProductEditVariants from "@/ui/components/retail-product-edit-variants";
import RetailProductEditPricing from "@/ui/components/retail-product-edit-pricing";
import RetailProductEditInventory from "@/ui/components/retail-product-edit-inventory";
import RetailProductEditSidebar from "@/ui/components/retail-product-edit-sidebar";
import { products } from "@/ui/data/retail-data";

interface ProductData {
  id: string;
  title: string;
  description: string;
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
  media?: any[];
  variants?: any[];
  pricing?: any;
  inventory?: any;
  salesData?: {
    unitsSold: number;
    revenue: number;
    margin: number;
  };
  rating?: number;
  reviewCount?: number;
}

export default function RetailProductEdit() {
  const { productId } = useParams();
  const isNewProduct = !productId || productId === "new";

  const [product, setProduct] = useState<ProductData>(() => {
    if (isNewProduct) {
      return {
        id: "new",
        title: "",
        description: "",
        status: "draft",
        category: "apparel",
        department: "fitness",
        vendor: "",
        tags: [],
        collections: [],
        publishingChannels: {
          memberApp: false,
          webStore: false,
          pos: true,
          thirdParty: false,
        },
        seo: {
          title: "",
          description: "",
          handle: "",
        },
        metafields: {},
        media: [],
        variants: [],
      };
    }

    // Find existing product
    const existingProduct = products.find((p) => p.id === productId);
    if (existingProduct) {
      // Map category to department
      const getDepartmentFromCategory = (category: string) => {
        switch (category) {
          case "spa":
          case "skincare":
            return "spa";
          case "fitness":
          case "equipment":
          case "apparel":
            return "fitness";
          case "supplements":
            return "nutrition";
          default:
            return "retail";
        }
      };

      return {
        id: existingProduct.id,
        title: existingProduct.title,
        description: existingProduct.description,
        status: existingProduct.status,
        category: existingProduct.category,
        department: getDepartmentFromCategory(existingProduct.category),
        vendor: existingProduct.brand,
        tags: existingProduct.tags,
        collections: existingProduct.isPopular ? ["Popular"] : [],
        publishingChannels: {
          memberApp: true,
          webStore: true,
          pos: true,
          thirdParty: false,
        },
        seo: {
          title: `${existingProduct.title} - ${existingProduct.brand}`,
          description: existingProduct.description,
          handle: existingProduct.title
            .toLowerCase()
            .replace(/\s+/g, "-")
            .replace(/[^a-z0-9-]/g, ""),
        },
        metafields: {
          sku: existingProduct.sku,
          barcode: existingProduct.barcode,
          supplier: existingProduct.supplier,
          cost_price: existingProduct.costPrice.toString(),
        },
        media: [],
        variants: existingProduct.variants || [],
        pricing: {
          basePrice: existingProduct.price,
          costPrice: existingProduct.costPrice,
          compareAtPrice: existingProduct.discountPrice
            ? existingProduct.price
            : null,
          discountPrice: existingProduct.discountPrice,
          taxClass: "standard",
          memberTiers: {
            basic: {
              enabled: false,
              discountType: "percentage" as const,
              discountValue: 0,
            },
            premium: {
              enabled: true,
              discountType: "percentage" as const,
              discountValue: 10,
            },
            vip: {
              enabled: true,
              discountType: "percentage" as const,
              discountValue: 15,
            },
          },
          promotional: {
            enabled: !!existingProduct.discountPrice,
            price: existingProduct.discountPrice || 0,
            startDate: "",
            endDate: "",
          },
        },
        inventory: {
          trackInventory: true,
          allowOverselling: false,
          locations: {
            "main-store": {
              stock: existingProduct.inventory.inStock,
              lowStockThreshold: existingProduct.inventory.lowStockThreshold,
              reorderPoint: existingProduct.inventory.reorderPoint,
            },
          },
          supplier: {
            name: existingProduct.supplier,
            supplierSku: existingProduct.sku,
            contactEmail: "",
            leadTimeDays: 7,
            minimumOrderQuantity: 10,
            notes: "",
          },
          barcodes: [existingProduct.barcode],
        },
        salesData: {
          unitsSold: existingProduct.salesStats.thisWeek,
          revenue: existingProduct.revenue.thisMonth,
          margin:
            ((existingProduct.price - existingProduct.costPrice) /
              existingProduct.price) *
            100,
        },
        rating: existingProduct.rating,
        reviewCount: existingProduct.reviewCount,
      };
    }

    return {
      id: "new",
      title: "",
      description: "",
      status: "draft",
      category: "apparel",
      department: "fitness",
      vendor: "",
      tags: [],
      collections: [],
      publishingChannels: {
        memberApp: false,
        webStore: false,
        pos: true,
        thirdParty: false,
      },
      seo: {
        title: "",
        description: "",
        handle: "",
      },
      metafields: {},
      media: [],
      variants: [],
    };
  });

  const [isDirty, setIsDirty] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  // Auto-generate SEO handle from title (only for new products)
  useEffect(() => {
    if (isNewProduct && product.title && !product.seo.handle) {
      const handle = product.title
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, "");
      setProduct((prev) => ({
        ...prev,
        seo: { ...prev.seo, handle },
      }));
    }
  }, [product.title, isNewProduct]);

  // Mark as initialized after first render
  useEffect(() => {
    setIsInitialized(true);
  }, []);

  // Auto-save functionality (only after initialization)
  useEffect(() => {
    if (isDirty && !isSaving && isInitialized) {
      const timer = setTimeout(() => {
        handleSave(true); // Auto-save
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [product, isDirty, isInitialized]);

  const handleBack = () => {
    if (isDirty) {
      return window.confirm(
        "You have unsaved changes. Are you sure you want to leave?"
      );
    }
    return true;
  };
  const handleSave = async (isAutoSave = false) => {
    setIsSaving(true);

    // Simulate API call
    await new Promise((resolve) =>
      setTimeout(resolve, isAutoSave ? 500 : 1000)
    );

    setIsSaving(false);
    setIsDirty(false);
    setLastSaved(new Date());

    if (!isAutoSave) {
      console.log("Product saved successfully");
    }
  };

  const handlePreview = () => {
    console.log("Preview product:", product);
  };

  const handleDuplicate = () => {
    const duplicatedProduct = {
      ...product,
      id: `${product.id}-copy`,
      title: `${product.title} (Copy)`,
      status: "draft",
    };
    console.log("Duplicate product:", duplicatedProduct);
  };

  const handleArchive = () => {
    setProduct((prev) => ({ ...prev, status: "archived" }));
    setIsDirty(true);
  };

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this product?")) {
      console.log("Delete product:", product.id);
      // Redirect will be handled by Link component
    }
  };

  const handleProductUpdate = (field: string, value: any) => {
    setProduct((prev) => ({ ...prev, [field]: value }));
    if (isInitialized) setIsDirty(true);
  };

  const handleBasicFieldUpdate = (field: string, value: string) => {
    setProduct((prev) => ({ ...prev, [field]: value }));
    if (isInitialized) setIsDirty(true);
  };

  const handleMediaUpdate = (media: any[]) => {
    setProduct((prev) => ({ ...prev, media }));
    if (isInitialized) setIsDirty(true);
  };

  const handleVariantsUpdate = (variants: any[]) => {
    setProduct((prev) => ({ ...prev, variants }));
    if (isInitialized) setIsDirty(true);
  };

  const handlePricingUpdate = (pricing: any) => {
    setProduct((prev) => ({ ...prev, pricing }));
    if (isInitialized) setIsDirty(true);
  };

  const handleInventoryUpdate = (inventory: any) => {
    setProduct((prev) => ({ ...prev, inventory }));
    if (isInitialized) setIsDirty(true);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Sticky Header */}
      <RetailProductEditHeader
        product={product}
        isDirty={isDirty}
        isSaving={isSaving}
        lastSaved={lastSaved}
        onBack={handleBack}
        onSave={() => handleSave(false)}
        onPreview={handlePreview}
        onDuplicate={handleDuplicate}
        onArchive={handleArchive}
        onDelete={!isNewProduct ? handleDelete : undefined}
      />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Product Details */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">
                  Product Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Product Name *
                  </label>
                  <Input
                    value={product.title}
                    onChange={(e) =>
                      handleBasicFieldUpdate("title", e.target.value)
                    }
                    placeholder="e.g., Nuera Wellness T-Shirt"
                    className="text-lg font-medium"
                  />

                  <p className="text-xs text-slate-500 mt-1">
                    {product.title.length}/120 characters
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Description
                  </label>
                  <Textarea
                    value={product.description}
                    onChange={(e) =>
                      handleBasicFieldUpdate("description", e.target.value)
                    }
                    placeholder="Describe your product's features, benefits, care instructions, or ingredients..."
                    rows={4}
                    className="resize-none"
                  />

                  <p className="text-xs text-slate-500 mt-1">
                    Include features, usage instructions, care instructions, or
                    ingredients
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Brand
                  </label>
                  <Select
                    value={product.vendor}
                    onValueChange={(value) =>
                      handleBasicFieldUpdate("vendor", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select or add brand" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="nuera-wellness">
                        Nuera Wellness
                      </SelectItem>
                      <SelectItem value="nike">Nike</SelectItem>
                      <SelectItem value="adidas">Adidas</SelectItem>
                      <SelectItem value="lululemon">Lululemon</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Tags
                  </label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {product.tags.map((tag, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="flex items-center gap-1"
                      >
                        {tag}
                        <XIcon
                          className="w-3 h-3 cursor-pointer"
                          onClick={() => {
                            const newTags = product.tags.filter(
                              (_, i) => i !== index
                            );
                            handleBasicFieldUpdate("tags", newTags);
                          }}
                        />
                      </Badge>
                    ))}
                  </div>
                  <Input
                    placeholder="Add tags (e.g., Skincare, Apparel, Supplement)"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && e.currentTarget.value.trim()) {
                        const newTag = e.currentTarget.value.trim();
                        if (!product.tags.includes(newTag)) {
                          handleBasicFieldUpdate("tags", [
                            ...product.tags,
                            newTag,
                          ]);
                        }
                        e.currentTarget.value = "";
                      }
                    }}
                  />

                  <p className="text-xs text-slate-500 mt-1">
                    Press Enter to add tags for quick filtering
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Media Gallery */}
            <RetailProductEditMedia
              product={product}
              onUpdate={handleMediaUpdate}
            />

            {/* Variants & Options */}
            <RetailProductEditVariants
              product={product}
              onUpdate={handleVariantsUpdate}
            />

            {/* Pricing */}
            <RetailProductEditPricing
              product={product}
              onUpdate={handlePricingUpdate}
            />

            {/* Inventory & Stock */}
            <RetailProductEditInventory
              product={product}
              onUpdate={handleInventoryUpdate}
            />

            {/* SEO */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold flex items-center">
                  <SearchIcon className="w-5 h-5 mr-2" />
                  Search Engine Optimization
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Page Title
                  </label>
                  <Input
                    value={product.seo?.title || ""}
                    onChange={(e) => {
                      const newSeo = { ...product.seo, title: e.target.value };
                      handleProductUpdate("seo", newSeo);
                    }}
                    placeholder="Premium Wellness T-Shirt - Nuera"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Meta Description
                  </label>
                  <Textarea
                    value={product.seo?.description || ""}
                    onChange={(e) => {
                      const newSeo = {
                        ...product.seo,
                        description: e.target.value,
                      };
                      handleProductUpdate("seo", newSeo);
                    }}
                    placeholder="Comfortable cotton blend t-shirt with wellness center branding"
                    rows={2}
                    className="resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    URL Handle
                  </label>
                  <div className="flex items-center">
                    <span className="text-sm text-slate-500 mr-2">
                      yourstore.com/products/
                    </span>
                    <Input
                      value={product.seo?.handle || ""}
                      onChange={(e) => {
                        const newSeo = {
                          ...product.seo,
                          handle: e.target.value,
                        };
                        handleProductUpdate("seo", newSeo);
                      }}
                      placeholder="nuera-wellness-t-shirt"
                      className="flex-1"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Metafields */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold flex items-center">
                  <TagIcon className="w-5 h-5 mr-2" />
                  Custom Attributes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(product.metafields || {}).map(
                    ([key, value], index) => (
                      <div key={index} className="grid grid-cols-2 gap-4">
                        <Input
                          value={key}
                          onChange={(e) => {
                            const newMetafields = { ...product.metafields };
                            delete newMetafields[key];
                            newMetafields[e.target.value] = value;
                            handleProductUpdate("metafields", newMetafields);
                          }}
                          placeholder="Attribute name (e.g., expiry_date, scent_profile)"
                        />

                        <div className="flex gap-2">
                          <Input
                            value={value}
                            onChange={(e) => {
                              const newMetafields = { ...product.metafields };
                              newMetafields[key] = e.target.value;
                              handleProductUpdate("metafields", newMetafields);
                            }}
                            placeholder="Attribute value"
                            className="flex-1"
                          />

                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              const newMetafields = { ...product.metafields };
                              delete newMetafields[key];
                              handleProductUpdate("metafields", newMetafields);
                            }}
                          >
                            <XIcon className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    )
                  )}

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const newMetafields = {
                        ...product.metafields,
                        [`custom_field_${Date.now()}`]: "",
                      };
                      handleProductUpdate("metafields", newMetafields);
                    }}
                    className="w-full"
                  >
                    <PlusIcon className="w-4 h-4 mr-2" />
                    Add Custom Attribute
                  </Button>
                  <p className="text-xs text-slate-500 mt-2">
                    Add custom attributes like expiry date, scent profile, or
                    sustainability rating
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="sticky top-24">
              <RetailProductEditSidebar
                product={product}
                onUpdate={handleProductUpdate}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
