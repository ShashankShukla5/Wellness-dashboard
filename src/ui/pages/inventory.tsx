import React, { useState } from "react";
import { GridIcon, ListIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import InventoryMetrics from "@/ui/components/inventory-metrics";
import InventorySearchFilter from "@/ui/components/inventory-search-filter";
import InventoryItemCard from "@/ui/components/inventory-item-card";
import InventoryTable from "@/ui/components/inventory-table";
import BatchUsageRulesModal from "@/ui/components/batch-usage-rules-modal";
import {
  inventoryMetrics,
  inventoryCategories,
  inventoryItems,
  getItemsByCategory,
  searchItems,
} from "@/ui/data/inventory-data";

const Inventory: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [isLoading, setIsLoading] = useState(false);
  const [showBatchUsageRulesModal, setShowBatchUsageRulesModal] =
    useState(false);

  // Filter items based on search and categories
  const getFilteredItems = () => {
    let filtered = inventoryItems;

    // Apply category filter
    if (selectedCategories.length > 0 && !selectedCategories.includes("all")) {
      filtered = filtered.filter((item) =>
        selectedCategories.includes(item.category)
      );
    }

    // Apply search filter
    if (searchQuery) {
      filtered = searchItems(searchQuery).filter(
        (item) =>
          selectedCategories.length === 0 ||
          selectedCategories.includes("all") ||
          selectedCategories.includes(item.category)
      );
    }

    return filtered;
  };

  const filteredItems = getFilteredItems();

  const handleItemSelect = (itemId: string) => {
    setSelectedItems((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleBulkAction = (action: string) => {
    console.log(`Bulk action: ${action} for items:`, selectedItems);

    if (action === "batch-usage-rules") {
      setShowBatchUsageRulesModal(true);
      return;
    }

    // Handle other bulk actions here
    setSelectedItems([]);
  };

  const handleClearSelection = () => {
    setSelectedItems([]);
  };

  const handleEdit = (itemId: string) => {
    console.log("Edit item:", itemId);
    // Navigation will be handled by Link component in the card
  };

  const handleDuplicate = (itemId: string) => {
    console.log("Duplicate item:", itemId);
    // Handle item duplication
  };

  const handleReorder = (itemId: string) => {
    console.log("Reorder item:", itemId);
    // Handle reordering
  };

  const handleUpdateStock = (itemId: string) => {
    console.log("Update stock for item:", itemId);
    // Handle stock update
  };

  const handleArchive = (itemId: string) => {
    console.log("Archive item:", itemId);
    // Handle archiving
  };

  const handleBatchUsageRulesAssign = (
    rule: any,
    mode: "append" | "overwrite"
  ) => {
    console.log(
      "Batch assigning usage rule:",
      rule,
      "Mode:",
      mode,
      "To items:",
      selectedItems
    );
    // Here you would typically make an API call to update the items
    setSelectedItems([]);
    setShowBatchUsageRulesModal(false);
  };

  // Create item names mapping for the modal
  const getItemNames = () => {
    const names: { [key: string]: string } = {};
    selectedItems.forEach((itemId) => {
      const item = inventoryItems.find((i) => i.id === itemId);
      if (item) {
        names[itemId] = item.name;
      }
    });
    return names;
  };

  return (
    <div className="space-y-8">
      {/* Metrics */}
      <InventoryMetrics metrics={inventoryMetrics} isLoading={isLoading} />

      {/* Search and Filters */}
      <div className="bg-white rounded-xl border border-slate-200/60 p-6 shadow-sm backdrop-blur-sm">
        <InventorySearchFilter
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategories={selectedCategories}
          onCategoryChange={setSelectedCategories}
          categories={inventoryCategories}
          selectedItems={selectedItems}
          onBulkAction={handleBulkAction}
          onClearSelection={handleClearSelection}
          totalResults={filteredItems.length}
        />
      </div>

      {/* View Mode Toggle and Results */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h2 className="text-lg font-semibold theme-text-primary">
            Inventory Items
          </h2>
          <span className="text-sm text-slate-500">
            {filteredItems.length}{" "}
            {filteredItems.length === 1 ? "item" : "items"}
            {searchQuery && ` matching "${searchQuery}"`}
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant={viewMode === "grid" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("grid")}
            className="rounded-xl"
          >
            <GridIcon className="w-4 h-4 mr-2" />
            Grid
          </Button>
          <Button
            variant={viewMode === "table" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("table")}
            className="rounded-xl"
          >
            <ListIcon className="w-4 h-4 mr-2" />
            Table
          </Button>
        </div>
      </div>

      {/* Items Display */}
      {filteredItems.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200/60 p-12 text-center shadow-sm backdrop-blur-sm">
          <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <GridIcon className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">
            No items found
          </h3>
          <p className="text-slate-600 mb-6 max-w-md mx-auto">
            {searchQuery || selectedCategories.length > 0
              ? "Try adjusting your search or filters to find what you're looking for."
              : "Get started by adding your first inventory item."}
          </p>
          <Link to="/inventory/new">
            <Button className="bg-gradient-to-r from-indigo-900 to-indigo-800 hover:from-indigo-800 hover:to-indigo-700 shadow-lg shadow-indigo-900/25 rounded-xl">
              Add First Item
            </Button>
          </Link>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <InventoryItemCard
              key={item.id}
              item={item}
              isSelected={selectedItems.includes(item.id)}
              onSelect={handleItemSelect}
              onEdit={handleEdit}
              onDuplicate={handleDuplicate}
              onReorder={handleReorder}
              onUpdateStock={handleUpdateStock}
              showBulkSelect={selectedItems.length > 0}
            />
          ))}
        </div>
      ) : (
        <InventoryTable
          items={filteredItems}
          onEdit={handleEdit}
          onDuplicate={handleDuplicate}
          onReorder={handleReorder}
          onUpdateStock={handleUpdateStock}
          onArchive={handleArchive}
        />
      )}

      {/* Load More / Pagination could go here */}
      {filteredItems.length > 0 && (
        <div className="flex justify-center pt-8">
          <Button
            variant="outline"
            className="rounded-xl border-slate-200/60 hover:bg-slate-50 transition-colors"
          >
            Load More Items
          </Button>
        </div>
      )}

      {/* Batch Usage Rules Modal */}
      <BatchUsageRulesModal
        isOpen={showBatchUsageRulesModal}
        onClose={() => setShowBatchUsageRulesModal(false)}
        selectedItems={selectedItems}
        itemNames={getItemNames()}
        onAssign={handleBatchUsageRulesAssign}
      />
    </div>
  );
};

export default Inventory;
