import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import RetailMetrics from "@/ui/components/retail-metrics";
import RetailNavigation from "@/ui/components/retail-navigation";
import RetailSearchFilter from "@/ui/components/retail-search-filter";
import ProductCard from "@/ui/components/product-card";
import RetailTable from "@/ui/components/retail-table";
import {
  retailMetrics,
  productCategories,
  products,
  getProductsByCategory,
  searchProducts,
} from "@/ui/data/retail-data";

export default function Retail() {
  const [activeTab, setActiveTab] = useState("spa");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sortBy, setSortBy] = useState("name");
  const [showAllProducts, setShowAllProducts] = useState(false);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Filter and search products
  const filteredProducts = useMemo(() => {
    let result = products;

    // Filter by active tab
    if (activeTab !== "all") {
      result = result.filter((product) => product.category === activeTab);
    }

    // Filter by selected categories (if any)
    if (selectedCategories.length > 0) {
      result = result.filter((product) =>
        selectedCategories.includes(product.category)
      );
    }

    // Filter by search query
    if (searchQuery) {
      const lowercaseQuery = searchQuery.toLowerCase();
      result = result.filter(
        (product) =>
          product.title.toLowerCase().includes(lowercaseQuery) ||
          product.description.toLowerCase().includes(lowercaseQuery) ||
          product.tags.some((tag) =>
            tag.toLowerCase().includes(lowercaseQuery)
          ) ||
          product.brand.toLowerCase().includes(lowercaseQuery) ||
          product.sku.toLowerCase().includes(lowercaseQuery)
      );
    }

    // Sort products
    result.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.title.localeCompare(b.title);
        case "price":
          return (a.discountPrice || a.price) - (b.discountPrice || b.price);
        case "rating":
          return b.rating - a.rating;
        case "sales":
          return b.salesStats.thisWeek - a.salesStats.thisWeek;
        case "revenue":
          return b.revenue.thisMonth - a.revenue.thisMonth;
        default:
          return 0;
      }
    });

    // Prioritize favorites and popular products
    return result.sort((a, b) => {
      if (a.isFavorite && !b.isFavorite) return -1;
      if (!a.isFavorite && b.isFavorite) return 1;
      if (a.isPopular && !b.isPopular) return -1;
      if (!a.isPopular && b.isPopular) return 1;
      return 0;
    });
  }, [activeTab, selectedCategories, searchQuery, sortBy]);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setSelectedCategories([]);
    setSearchQuery("");
  };

  const handleProductSelect = (productId: string) => {
    setSelectedProducts((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleBulkAction = (action: string) => {
    console.log("Bulk action:", action, "for products:", selectedProducts);
    // Here you would implement the actual bulk actions
    setSelectedProducts([]);
  };

  const handleClearSelection = () => {
    setSelectedProducts([]);
  };

  const handleAddProduct = (productData: any) => {
    // Navigation handled by Link component in RetailNavigation
  };
  const handleEditProduct = (productId: string) => {
    // Navigation is handled by Link components in ProductCard and RetailTable
    // This function is kept for compatibility but actual navigation uses Link components
    console.log("Edit product requested for:", productId);
  };
  const handleDuplicateProduct = (productId: string) => {
    console.log("Duplicate product:", productId);
  };

  const handleToggleProductStatus = (productId: string) => {
    console.log("Toggle status for product:", productId);
  };

  const handleViewMoreProducts = () => {
    setShowAllProducts(true);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Retail Navigation */}
      <RetailNavigation
        activeTab={activeTab}
        onTabChange={handleTabChange}
        onAddProduct={handleAddProduct}
        isSticky={true}
      />

      <div className="max-w-7xl mx-auto px-6 py-6 space-y-5">
        {/* Metrics Section */}
        <RetailMetrics metrics={retailMetrics} isLoading={isLoading} />

        {/* Search and Filters */}
        <RetailSearchFilter
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategories={selectedCategories}
          onCategoryChange={setSelectedCategories}
          categories={productCategories}
          selectedProducts={selectedProducts}
          onBulkAction={handleBulkAction}
          onClearSelection={handleClearSelection}
          totalResults={filteredProducts.length}
        />

        {/* Results Count */}
        <div className="flex items-center justify-end">
          <div className="text-sm text-slate-600">
            {filteredProducts.length} of {products.length} products
          </div>
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-xl border border-slate-200 p-6 animate-pulse"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="h-6 bg-slate-200 rounded w-3/4 mb-3"></div>
                    <div className="h-8 bg-slate-200 rounded w-1/3 mb-3"></div>
                    <div className="h-4 bg-slate-200 rounded w-full mb-4"></div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-16 bg-slate-200 rounded-lg"></div>
                  <div className="h-16 bg-slate-200 rounded-lg"></div>
                  <div className="h-16 bg-slate-200 rounded-lg"></div>
                  <div className="h-16 bg-slate-200 rounded-lg"></div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            style={{
              animation: "fadeIn 0.6s ease-out",
            }}
          >
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                style={{
                  animation: `slideInUp 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                <ProductCard
                  product={product}
                  isSelected={selectedProducts.includes(product.id)}
                  onSelect={handleProductSelect}
                  showBulkSelect={selectedProducts.length > 0}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl text-slate-400">📦</span>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              No products found
            </h3>
            <p className="text-slate-600 mb-6">
              {searchQuery
                ? `No products match "${searchQuery}". Try adjusting your search or filters.`
                : "No products available in this category."}
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategories([]);
              }}
              className="text-indigo-600 hover:text-indigo-700 font-medium"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Products Table */}
        {!isLoading && filteredProducts.length > 0 && (
          <div className="mt-8">
            <RetailTable
              products={filteredProducts}
              onEdit={handleEditProduct}
              onDuplicate={handleDuplicateProduct}
              onToggleStatus={handleToggleProductStatus}
              onDelete={(productId) =>
                console.log("Delete product:", productId)
              }
              onConfigure={(productId) =>
                console.log("Configure product:", productId)
              }
              onViewDetails={(productId) =>
                console.log("View details:", productId)
              }
              maxItems={showAllProducts ? undefined : 10}
              onViewMore={showAllProducts ? undefined : handleViewMoreProducts}
            />
          </div>
        )}
      </div>

      <style jsx>
        {`
          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }

          @keyframes slideInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </div>
  );
}
