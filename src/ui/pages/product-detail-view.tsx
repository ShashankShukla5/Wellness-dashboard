import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeftIcon,
  StarIcon,
  EditIcon,
  TrendingUpIcon,
  TrendingDownIcon,
  PackageIcon,
  DollarSignIcon,
  BarChart3Icon,
  AlertTriangleIcon,
  CheckCircleIcon,
  EyeIcon,
  CopyIcon,
  MoreHorizontalIcon,
  TagIcon,
  UserIcon,
  CalendarIcon,
  TruckIcon,
  ShoppingBagIcon,
} from "lucide-react";
import { products } from "@/ui/data/retail-data";

export default function ProductDetailView() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      const foundProduct =
        products.find((p) => p.id === productId) || products[0];
      setProduct(foundProduct);
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [productId]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-slate-200 rounded w-64"></div>
            <div className="grid grid-cols-3 gap-8">
              <div className="col-span-2 space-y-6">
                <div className="h-96 bg-slate-200 rounded-xl"></div>
                <div className="h-64 bg-slate-200 rounded-xl"></div>
              </div>
              <div className="space-y-4">
                <div className="h-32 bg-slate-200 rounded-xl"></div>
                <div className="h-48 bg-slate-200 rounded-xl"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-slate-50 p-6">
        <div className="max-w-7xl mx-auto text-center py-12">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">
            Product Not Found
          </h1>
          <Link to="/retail" className="text-indigo-600 hover:text-indigo-700">
            Back to Retail
          </Link>
        </div>
      </div>
    );
  }

  const currentPrice = product.discountPrice || product.price;
  const profitMargin = (
    ((currentPrice - product.costPrice) / currentPrice) *
    100
  ).toFixed(1);
  const totalVariants = product.variants?.length || 0;
  const totalStock =
    product.variants?.reduce((sum, v) => sum + (v.stock || 0), 0) ||
    product.inventory.inStock;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Sticky Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link
                to="/retail"
                className="flex items-center text-slate-600 hover:text-slate-900 transition-colors"
              >
                <ArrowLeftIcon className="w-5 h-5 mr-2" />
                Products
              </Link>
              <div className="text-slate-300">•</div>
              <h1 className="text-xl font-semibold text-slate-900">
                {product.title}
              </h1>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <EyeIcon className="w-4 h-4 mr-2" />
                Preview
              </Button>
              <Button variant="outline" size="sm">
                <CopyIcon className="w-4 h-4 mr-2" />
                Duplicate
              </Button>
              <Link to={`/retail/edit/${product.id}`}>
                <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
                  <EditIcon className="w-4 h-4 mr-2" />
                  Edit Product
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Product Overview */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-3">
                    <Badge className="bg-green-100 text-green-800 border-green-200">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                      {product.status}
                    </Badge>
                    {product.isPopular && (
                      <Badge variant="secondary">Popular</Badge>
                    )}
                    {product.needsAttention && (
                      <Badge variant="destructive">
                        <AlertTriangleIcon className="w-3 h-3 mr-1" />
                        Needs Attention
                      </Badge>
                    )}
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">
                    {product.title}
                  </h2>
                  <p className="text-slate-600 mb-4">{product.description}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-slate-100 text-slate-700 rounded-md text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Rating */}
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <StarIcon
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating)
                              ? "text-yellow-400 fill-current"
                              : "text-slate-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-medium text-slate-900">
                      {product.rating}
                    </span>
                    <span className="text-slate-500">
                      ({product.reviewCount} reviews)
                    </span>
                  </div>
                </div>

                {/* Product Image Placeholder */}
                <div className="w-32 h-32 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg flex items-center justify-center border border-slate-200 ml-6">
                  <PackageIcon className="w-12 h-12 text-indigo-300" />
                </div>
              </div>
            </div>

            {/* Detailed Tabs */}
            <Tabs defaultValue="pricing" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="pricing">Pricing</TabsTrigger>
                <TabsTrigger value="inventory">Inventory</TabsTrigger>
                <TabsTrigger value="variants">Variants</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>

              <TabsContent value="pricing" className="mt-6">
                <div className="bg-white rounded-xl border border-slate-200 p-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-6">
                    Pricing Configuration
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                          Base Price
                        </label>
                        <div className="text-2xl font-bold text-slate-900">
                          ${product.price.toFixed(2)}
                        </div>
                      </div>
                      {product.discountPrice && (
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">
                            Sale Price
                          </label>
                          <div className="text-2xl font-bold text-green-600">
                            ${product.discountPrice.toFixed(2)}
                          </div>
                          <div className="text-sm text-slate-500">
                            Save $
                            {(product.price - product.discountPrice).toFixed(2)}{" "}
                            (
                            {(
                              ((product.price - product.discountPrice) /
                                product.price) *
                              100
                            ).toFixed(0)}
                            % off)
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                          Cost Price
                        </label>
                        <div className="text-lg text-slate-600">
                          ${product.costPrice.toFixed(2)}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                          Profit Margin
                        </label>
                        <div className="text-lg font-semibold text-green-600">
                          {profitMargin}%
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="inventory" className="mt-6">
                <div className="bg-white rounded-xl border border-slate-200 p-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-6">
                    Inventory Management
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                          Current Stock
                        </label>
                        <div className="text-2xl font-bold text-slate-900">
                          {totalStock}
                        </div>
                        <div className="text-sm text-slate-500">
                          units available
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                          SKU
                        </label>
                        <div className="text-sm font-mono text-slate-600 bg-slate-50 px-2 py-1 rounded">
                          {product.sku}
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                          Low Stock Alert
                        </label>
                        <div className="text-lg text-slate-600">
                          {product.inventory.lowStockThreshold} units
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                          Reorder Point
                        </label>
                        <div className="text-lg text-slate-600">
                          {product.inventory.reorderPoint} units
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                          Inventory Value
                        </label>
                        <div className="text-lg text-slate-600">
                          ${(totalStock * product.costPrice).toLocaleString()}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                          Barcode
                        </label>
                        <div className="text-sm font-mono text-slate-600 bg-slate-50 px-2 py-1 rounded">
                          {product.barcode}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="variants" className="mt-6">
                <div className="bg-white rounded-xl border border-slate-200 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-slate-900">
                      Product Variants
                    </h3>
                    <Badge variant="outline">{totalVariants} variants</Badge>
                  </div>
                  {product.variants && product.variants.length > 0 ? (
                    <div className="space-y-3">
                      {product.variants.map((variant) => (
                        <div
                          key={variant.id}
                          className="flex items-center justify-between p-4 border border-slate-200 rounded-lg"
                        >
                          <div className="flex-1">
                            <div className="font-medium text-slate-900">
                              {variant.size ||
                                variant.flavor ||
                                variant.color ||
                                "Standard"}
                              {variant.color &&
                                variant.size &&
                                ` - ${variant.size}`}
                            </div>
                            <div className="text-sm text-slate-500">
                              SKU: {variant.sku}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-medium text-slate-900">
                              $
                              {variant.price?.toFixed(2) ||
                                product.price.toFixed(2)}
                            </div>
                            <div className="text-sm text-slate-500">
                              {variant.stock} in stock
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-slate-500">
                      <PackageIcon className="w-12 h-12 mx-auto mb-3 text-slate-300" />

                      <p>No variants configured for this product</p>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="analytics" className="mt-6">
                <div className="bg-white rounded-xl border border-slate-200 p-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-6">
                    Performance Analytics
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                        <div>
                          <div className="text-sm text-slate-600">
                            Weekly Sales
                          </div>
                          <div className="text-2xl font-bold text-slate-900">
                            {product.salesStats.thisWeek}
                          </div>
                        </div>
                        <div className="flex items-center text-sm">
                          {product.salesStats.change > 0 ? (
                            <TrendingUpIcon className="w-4 h-4 text-green-600 mr-1" />
                          ) : (
                            <TrendingDownIcon className="w-4 h-4 text-red-600 mr-1" />
                          )}
                          <span
                            className={
                              product.salesStats.change > 0
                                ? "text-green-600"
                                : "text-red-600"
                            }
                          >
                            {product.salesStats.change > 0 ? "+" : ""}
                            {product.salesStats.change.toFixed(1)}%
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                        <div>
                          <div className="text-sm text-slate-600">
                            Monthly Revenue
                          </div>
                          <div className="text-2xl font-bold text-slate-900">
                            ${product.revenue.thisMonth.toLocaleString()}
                          </div>
                        </div>
                        <div className="flex items-center text-sm">
                          {product.revenue.change > 0 ? (
                            <TrendingUpIcon className="w-4 h-4 text-green-600 mr-1" />
                          ) : (
                            <TrendingDownIcon className="w-4 h-4 text-red-600 mr-1" />
                          )}
                          <span
                            className={
                              product.revenue.change > 0
                                ? "text-green-600"
                                : "text-red-600"
                            }
                          >
                            {product.revenue.change > 0 ? "+" : ""}
                            {product.revenue.change.toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 border border-slate-200 rounded-lg">
                        <div className="text-sm text-slate-600 mb-1">
                          Customer Rating
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="text-2xl font-bold text-slate-900">
                            {product.rating}
                          </div>
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <StarIcon
                                key={i}
                                className={`w-4 h-4 ${
                                  i < Math.floor(product.rating)
                                    ? "text-yellow-400 fill-current"
                                    : "text-slate-300"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <div className="text-sm text-slate-500">
                          {product.reviewCount} reviews
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="settings" className="mt-6">
                <div className="bg-white rounded-xl border border-slate-200 p-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-6">
                    Product Settings
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                          Category
                        </label>
                        <div className="text-lg text-slate-600 capitalize">
                          {product.category}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                          Brand
                        </label>
                        <div className="text-lg text-slate-600">
                          {product.brand}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                          Supplier
                        </label>
                        <div className="text-lg text-slate-600">
                          {product.supplier}
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                          Product Status
                        </label>
                        <Badge className="bg-green-100 text-green-800 border-green-200">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                          {product.status}
                        </Badge>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                          Special Flags
                        </label>
                        <div className="space-y-2">
                          {product.isPopular && (
                            <Badge variant="secondary">Popular Product</Badge>
                          )}
                          {product.isFavorite && (
                            <Badge variant="outline">Favorited</Badge>
                          )}
                          {product.needsAttention && (
                            <Badge variant="destructive">
                              <AlertTriangleIcon className="w-3 h-3 mr-1" />
                              Needs Attention
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                Quick Stats
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Current Price</span>
                  <span className="font-semibold text-slate-900">
                    ${currentPrice.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Profit Margin</span>
                  <span className="font-semibold text-green-600">
                    {profitMargin}%
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Total Stock</span>
                  <span className="font-semibold text-slate-900">
                    {totalStock}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Weekly Sales</span>
                  <span className="font-semibold text-slate-900">
                    {product.salesStats.thisWeek}
                  </span>
                </div>
              </div>
            </div>

            {/* Stock Status */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                Stock Status
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Status</span>
                  <div className="flex items-center">
                    {totalStock > product.inventory.lowStockThreshold ? (
                      <CheckCircleIcon className="w-4 h-4 text-green-600 mr-1" />
                    ) : (
                      <AlertTriangleIcon className="w-4 h-4 text-amber-600 mr-1" />
                    )}
                    <span
                      className={
                        totalStock > product.inventory.lowStockThreshold
                          ? "text-green-600"
                          : "text-amber-600"
                      }
                    >
                      {totalStock > product.inventory.lowStockThreshold
                        ? "In Stock"
                        : "Low Stock"}
                    </span>
                  </div>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      totalStock > product.inventory.lowStockThreshold
                        ? "bg-green-500"
                        : "bg-amber-500"
                    }`}
                    style={{
                      width: `${Math.min((totalStock / product.inventory.reorderPoint) * 100, 100)}%`,
                    }}
                  ></div>
                </div>
                <div className="text-xs text-slate-500">
                  {totalStock} / {product.inventory.reorderPoint} units (reorder
                  point)
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                Actions
              </h3>
              <div className="space-y-3">
                <Link to={`/retail/edit/${product.id}`} className="w-full">
                  <Button className="w-full bg-indigo-600 hover:bg-indigo-700">
                    <EditIcon className="w-4 h-4 mr-2" />
                    Edit Product
                  </Button>
                </Link>
                <Button variant="outline" className="w-full">
                  <CopyIcon className="w-4 h-4 mr-2" />
                  Duplicate Product
                </Button>
                <Button variant="outline" className="w-full">
                  <BarChart3Icon className="w-4 h-4 mr-2" />
                  View Analytics
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
