import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ArrowLeftIcon,
  EyeIcon,
  CopyIcon,
  MoreHorizontalIcon,
  ArchiveIcon,
  TrashIcon,
} from "lucide-react";

interface RetailProductEditHeaderProps {
  product?: {
    id: string;
    title: string;
    status: string;
  };
  isDirty?: boolean;
  isSaving?: boolean;
  lastSaved?: Date | null;
  onBack?: () => void;
  onSave: () => void;
  onPreview: () => void;
  onDuplicate: () => void;
  onArchive?: () => void;
  onDelete?: () => void;
}

const statusConfig = {
  active: {
    label: "Active",
    variant: "default" as const,
    color: "bg-green-100 text-green-800",
  },
  draft: {
    label: "Draft",
    variant: "secondary" as const,
    color: "bg-yellow-100 text-yellow-800",
  },
  archived: {
    label: "Archived",
    variant: "outline" as const,
    color: "bg-gray-100 text-gray-800",
  },
};

export default function RetailProductEditHeader({
  product,
  isDirty = false,
  isSaving = false,
  lastSaved,
  onBack,
  onSave,
  onPreview,
  onDuplicate,
  onArchive,
  onDelete,
}: RetailProductEditHeaderProps) {
  const [isSticky, setIsSticky] = useState(false);

  const getTimeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    if (seconds < 60) return `${seconds} seconds ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes} minutes ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours} hours ago`;
  };

  const currentStatus = product?.status || "draft";
  const statusInfo = statusConfig[currentStatus as keyof typeof statusConfig];

  return (
    <div
      className={`sticky top-0 z-50 bg-white border-b border-slate-200 transition-shadow duration-200 ${
        isSticky ? "shadow-sm" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Left side - Back button and title */}
          <div className="flex items-center space-x-4">
            <Link to="/retail">
              <Button
                variant="ghost"
                size="sm"
                className="text-slate-600 hover:text-slate-900"
              >
                <ArrowLeftIcon className="w-4 h-4 mr-2" />
                Products
              </Button>
            </Link>

            <div className="flex items-center space-x-3">
              <h1 className="text-xl font-semibold text-slate-900 truncate max-w-md">
                {product?.title || "New Product"}
              </h1>

              <Badge className={statusInfo.color} variant="outline">
                {statusInfo.label}
              </Badge>
            </div>
          </div>

          {/* Right side - Actions and save status */}
          <div className="flex items-center space-x-3">
            {/* Save status */}
            <div className="text-sm text-slate-600">
              {isSaving ? (
                <span className="flex items-center">
                  <div className="w-3 h-3 border border-slate-300 border-t-slate-600 rounded-full animate-spin mr-2" />
                  Saving...
                </span>
              ) : isDirty ? (
                <span className="text-amber-600">Unsaved changes</span>
              ) : lastSaved ? (
                <span>Saved {getTimeAgo(lastSaved)}</span>
              ) : null}
            </div>

            {/* Action buttons */}
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={onPreview}
                className="text-slate-700 border-slate-200 hover:bg-slate-50"
              >
                <EyeIcon className="w-4 h-4 mr-2" />
                Preview
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={onDuplicate}
                className="text-slate-700 border-slate-200 hover:bg-slate-50"
              >
                <CopyIcon className="w-4 h-4 mr-2" />
                Duplicate
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-slate-700 border-slate-200 hover:bg-slate-50"
                  >
                    <MoreHorizontalIcon className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  {onArchive && (
                    <DropdownMenuItem onClick={onArchive}>
                      <ArchiveIcon className="w-4 h-4 mr-2" />
                      Archive product
                    </DropdownMenuItem>
                  )}
                  {onDelete && (
                    <>
                      <DropdownMenuSeparator />

                      <DropdownMenuItem
                        onClick={onDelete}
                        className="text-red-600 focus:text-red-600"
                      >
                        <TrashIcon className="w-4 h-4 mr-2" />
                        Delete product
                      </DropdownMenuItem>
                    </>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>

              <Button
                onClick={onSave}
                disabled={isSaving}
                className="bg-indigo-600 hover:bg-indigo-700 text-white"
              >
                {isSaving ? "Saving..." : "Save"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
