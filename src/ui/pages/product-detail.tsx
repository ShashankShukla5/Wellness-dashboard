import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeftIcon,
  StarIcon,
  ShoppingCartIcon,
  HeartIcon,
  ShareIcon,
  EditIcon,
  TrendingUpIcon,
  TrendingDownIcon,
  PackageIcon,
  DollarSignIcon,
  UsersIcon,
  BarChart3Icon,
  AlertTriangleIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  TagIcon,
} from "lucide-react";
import { products } from "@/ui/data/retail-data";

export default function ProductDetail() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    // Simulate loading and find product
    const timer = setTimeout(() => {
      const foundProduct =
        products.find((p) => p.id === productId) ||
        products.find((p) => p.id === "prd_002"); // Default to Hydrating Facial Cream
      setProduct(foundProduct);
      setSelectedVariant(foundProduct?.variants?.[0] || null);
      setIsFavorite(foundProduct?.isFavorite || false);
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [productId]);

  const handleToggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-slate-200 rounded w-64 mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="h-96 bg-slate-200 rounded-xl"></div>
              <div className="space-y-4">
                <div className="h-8 bg-slate-200 rounded w-3/4"></div>
                <div className="h-6 bg-slate-200 rounded w-1/2"></div>
                <div className="h-20 bg-slate-200 rounded"></div>
                <div className="h-12 bg-slate-200 rounded w-1/3"></div>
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
  const savings = product.discountPrice
    ? product.price - product.discountPrice
    : 0;
  const profitMargin = (
    ((currentPrice - product.costPrice) / currentPrice) *
    100
  ).toFixed(1);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link
                to="/retail"
                className="flex items-center text-slate-600 hover:text-slate-900 transition-colors"
              >
                <ArrowLeftIcon className="w-5 h-5 mr-2" />
                Back to Products
              </Link>
              <div className="text-slate-300">•</div>
              <div className="text-sm text-slate-600">SKU: {product.sku}</div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleToggleFavorite}
                className={`${isFavorite ? "text-red-600 border-red-200" : ""}`}
              >
                <HeartIcon
                  className={`w-4 h-4 mr-2 ${isFavorite ? "fill-current" : ""}`}
                />

                {isFavorite ? "Favorited" : "Add to Favorites"}
              </Button>
              <Button variant="outline" size="sm">
                <ShareIcon className="w-4 h-4 mr-2" />
                Share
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
        {/* Product Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="aspect-square bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl flex items-center justify-center border border-slate-200">
              <div className="text-center">
                <PackageIcon className="w-24 h-24 text-indigo-300 mx-auto mb-4" />

                <p className="text-indigo-600 font-medium">Product Image</p>
                <p className="text-sm text-indigo-500">
                  High-resolution product photo would appear here
                </p>
              </div>
            </div>
            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="aspect-square bg-slate-100 rounded-lg border border-slate-200 flex items-center justify-center"
                >
                  <PackageIcon className="w-6 h-6 text-slate-400" />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center space-x-2 mb-2">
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
              <h1 className="text-3xl font-bold text-slate-900 mb-2">
                {product.title}
              </h1>
              <p className="text-lg text-slate-600 mb-4">
                {product.description}
              </p>

              {/* Rating */}
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon
                      key={i}
                      className={`w-5 h-5 ${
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

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
              <div className="flex items-center space-x-4 mb-4">
                <div className="text-3xl font-bold text-slate-900">
                  ${currentPrice.toFixed(2)}
                </div>
                {product.discountPrice && (
                  <>
                    <div className="text-xl text-slate-500 line-through">
                      ${product.price.toFixed(2)}
                    </div>
                    <Badge className="bg-red-100 text-red-800 border-red-200">
                      Save ${savings.toFixed(2)}
                    </Badge>
                  </>
                )}
              </div>

              {/* Variants */}
              {product.variants && product.variants.length > 0 && (
                <div className="mb-4">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Available Options:
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {product.variants.map((variant) => (
                      <button
                        key={variant.id}
                        onClick={() => setSelectedVariant(variant)}
                        className={`p-3 rounded-lg border text-sm font-medium transition-colors ${
                          selectedVariant?.id === variant.id
                            ? "border-indigo-300 bg-indigo-50 text-indigo-700"
                            : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                        }`}
                      >
                        {variant.size ||
                          variant.flavor ||
                          variant.color ||
                          "Standard"}
                        <div className="text-xs text-slate-500 mt-1">
                          {variant.stock} in stock
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <Button className="bg-indigo-600 hover:bg-indigo-700">
                  <ShoppingCartIcon className="w-4 h-4 mr-2" />
                  Add to Cart
                </Button>
                <Button variant="outline">Quick Order</Button>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-lg border border-slate-200 p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-600">Profit Margin</span>
                  <DollarSignIcon className="w-4 h-4 text-green-600" />
                </div>
                <div className="text-2xl font-bold text-slate-900">
                  {profitMargin}%
                </div>
              </div>
              <div className="bg-white rounded-lg border border-slate-200 p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-600">In Stock</span>
                  <PackageIcon className="w-4 h-4 text-blue-600" />
                </div>
                <div className="text-2xl font-bold text-slate-900">
                  {product.inventory.inStock}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Information Tabs */}
        <Tabs defaultValue="analytics" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="inventory">Inventory</TabsTrigger>
            <TabsTrigger value="supplier">Supplier Info</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>

          <TabsContent value="analytics" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Sales Performance */}
              <div className="bg-white rounded-xl border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-slate-900">Weekly Sales</h3>
                  <BarChart3Icon className="w-5 h-5 text-indigo-600" />
                </div>
                <div className="text-2xl font-bold text-slate-900 mb-2">
                  {product.salesStats.thisWeek}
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
                  <span className="text-slate-500 ml-1">vs last week</span>
                </div>
              </div>

              {/* Revenue */}
              <div className="bg-white rounded-xl border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-slate-900">
                    Monthly Revenue
                  </h3>
                  <DollarSignIcon className="w-5 h-5 text-green-600" />
                </div>
                <div className="text-2xl font-bold text-slate-900 mb-2">
                  ${product.revenue.thisMonth.toLocaleString()}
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
                  <span className="text-slate-500 ml-1">vs last month</span>
                </div>
              </div>

              {/* Customer Rating */}
              <div className="bg-white rounded-xl border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-slate-900">
                    Customer Rating
                  </h3>
                  <StarIcon className="w-5 h-5 text-yellow-500" />
                </div>
                <div className="text-2xl font-bold text-slate-900 mb-2">
                  {product.rating}/5.0
                </div>
                <div className="text-sm text-slate-600">
                  Based on {product.reviewCount} reviews
                </div>
              </div>

              {/* Stock Status */}
              <div className="bg-white rounded-xl border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-slate-900">Stock Status</h3>
                  <PackageIcon className="w-5 h-5 text-blue-600" />
                </div>
                <div className="text-2xl font-bold text-slate-900 mb-2">
                  {product.inventory.inStock}
                </div>
                <div className="flex items-center text-sm">
                  {product.inventory.inStock >
                  product.inventory.lowStockThreshold ? (
                    <CheckCircleIcon className="w-4 h-4 text-green-600 mr-1" />
                  ) : (
                    <AlertTriangleIcon className="w-4 h-4 text-amber-600 mr-1" />
                  )}
                  <span
                    className={
                      product.inventory.inStock >
                      product.inventory.lowStockThreshold
                        ? "text-green-600"
                        : "text-amber-600"
                    }
                  >
                    {product.inventory.inStock >
                    product.inventory.lowStockThreshold
                      ? "In Stock"
                      : "Low Stock"}
                  </span>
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
                      {product.inventory.inStock} units
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Low Stock Threshold
                    </label>
                    <div className="text-lg text-slate-600">
                      {product.inventory.lowStockThreshold} units
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Reorder Point
                    </label>
                    <div className="text-lg text-slate-600">
                      {product.inventory.reorderPoint} units
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Cost Price
                    </label>
                    <div className="text-lg text-slate-600">
                      ${product.costPrice.toFixed(2)}
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Inventory Value
                    </label>
                    <div className="text-lg text-slate-600">
                      $
                      {(
                        product.inventory.inStock * product.costPrice
                      ).toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Barcode
                    </label>
                    <div className="text-lg text-slate-600 font-mono">
                      {product.barcode}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="supplier" className="mt-6">
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-6">
                Supplier Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Supplier Name
                    </label>
                    <div className="text-lg text-slate-900 font-medium">
                      {product.supplier}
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
                </div>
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
                      Product SKU
                    </label>
                    <div className="text-lg text-slate-600 font-mono">
                      {product.sku}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="reviews" className="mt-6">
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-slate-900">
                  Customer Reviews
                </h3>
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

              {/* Sample Reviews */}
              <div className="space-y-6">
                {[
                  {
                    name: "Sarah M.",
                    rating: 5,
                    date: "2 days ago",
                    comment:
                      "Amazing product! The hydrating cream works wonders on my skin. Highly recommend for anyone with dry skin.",
                  },
                  {
                    name: "Jennifer K.",
                    rating: 5,
                    date: "1 week ago",
                    comment:
                      "Love this facial cream! It's lightweight but very moisturizing. Perfect for daily use.",
                  },
                  {
                    name: "Maria L.",
                    rating: 4,
                    date: "2 weeks ago",
                    comment:
                      "Good quality cream with nice texture. A bit pricey but worth it for the results.",
                  },
                ].map((review, index) => (
                  <div
                    key={index}
                    className="border-b border-slate-100 pb-4 last:border-b-0"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-slate-900">
                          {review.name}
                        </span>
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <StarIcon
                              key={i}
                              className={`w-3 h-3 ${
                                i < review.rating
                                  ? "text-yellow-400 fill-current"
                                  : "text-slate-300"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <span className="text-sm text-slate-500">
                        {review.date}
                      </span>
                    </div>
                    <p className="text-slate-600">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
