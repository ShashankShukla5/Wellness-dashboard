import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  ArrowLeftIcon,
  SaveIcon,
  EyeIcon,
  CopyIcon,
  MoreHorizontalIcon,
  ArchiveIcon,
  TrashIcon,
  CheckIcon,
} from "lucide-react";

interface ServiceEditHeaderProps {
  service: any;
  isDirty: boolean;
  isSaving: boolean;
  lastSaved: Date | null;
  onBack: () => boolean;
  onSave: () => void;
  onPreview: () => void;
  onDuplicate: () => void;
}

export default function ServiceEditHeader({
  service,
  isDirty,
  isSaving,
  lastSaved,
  onBack,
  onSave,
  onPreview,
  onDuplicate,
}: ServiceEditHeaderProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return (
          <Badge className="bg-green-100 text-green-800 border-green-200">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
            Active
          </Badge>
        );

      case "draft":
        return (
          <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">
            <div className="w-2 h-2 bg-yellow-500 rounded-full mr-2" />
            Draft
          </Badge>
        );

      case "archived":
        return (
          <Badge className="bg-gray-100 text-gray-800 border-gray-200">
            <div className="w-2 h-2 bg-gray-500 rounded-full mr-2" />
            Archived
          </Badge>
        );

      default:
        return null;
    }
  };

  const getSaveStatus = () => {
    if (isSaving) {
      return (
        <span className="text-sm text-slate-500 flex items-center">
          <div className="w-4 h-4 border-2 border-slate-300 border-t-slate-600 rounded-full animate-spin mr-2" />
          Saving...
        </span>
      );
    }

    if (isDirty) {
      return <span className="text-sm text-slate-500">Unsaved changes</span>;
    }

    if (lastSaved) {
      const secondsAgo = Math.floor((Date.now() - lastSaved.getTime()) / 1000);
      return (
        <span className="text-sm text-slate-500 flex items-center">
          <CheckIcon className="w-4 h-4 text-green-500 mr-1" />
          Saved{" "}
          {secondsAgo < 60
            ? `${secondsAgo}s ago`
            : `${Math.floor(secondsAgo / 60)}m ago`}
        </span>
      );
    }

    return null;
  };

  return (
    <div className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Left side - Back button and title */}
          <div className="flex items-center space-x-4">
            <Link to="/services">
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  if (!onBack()) {
                    e.preventDefault();
                  }
                }}
                className="hover:bg-slate-100"
              >
                <ArrowLeftIcon className="w-4 h-4 mr-2" />
                Services
              </Button>
            </Link>

            <div className="flex items-center space-x-3">
              <h1 className="text-xl font-semibold text-slate-900">
                {service.title || "New Service"}
              </h1>
              {getStatusBadge(service.status)}
            </div>
          </div>

          {/* Right side - Actions and save status */}
          <div className="flex items-center space-x-4">
            {getSaveStatus()}

            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={onPreview}
                className="hover:bg-slate-50"
              >
                <EyeIcon className="w-4 h-4 mr-2" />
                Preview
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={onDuplicate}
                className="hover:bg-slate-50"
              >
                <CopyIcon className="w-4 h-4 mr-2" />
                Duplicate
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="hover:bg-slate-50"
                  >
                    <MoreHorizontalIcon className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem>
                    <ArchiveIcon className="w-4 h-4 mr-2" />
                    Archive Service
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />

                  <DropdownMenuItem className="text-red-600">
                    <TrashIcon className="w-4 h-4 mr-2" />
                    Delete Service
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Button
                onClick={onSave}
                disabled={isSaving}
                className="bg-indigo-600 hover:bg-indigo-700 text-white"
              >
                <SaveIcon className="w-4 h-4 mr-2" />
                Save
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
