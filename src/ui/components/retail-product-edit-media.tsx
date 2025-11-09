import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  ImageIcon,
  PlusIcon,
  XIcon,
  StarIcon,
  UploadIcon,
  GripVerticalIcon,
  PlayIcon,
} from "lucide-react";

interface MediaItem {
  id: string;
  url: string;
  alt: string;
  type: "image" | "video";
  isPrimary?: boolean;
}

interface RetailProductEditMediaProps {
  product: {
    id: string;
    title: string;
    media?: MediaItem[];
  };
  onUpdate: (media: MediaItem[]) => void;
}

export default function RetailProductEditMedia({
  product,
  onUpdate,
}: RetailProductEditMediaProps) {
  const [media, setMedia] = useState<MediaItem[]>(product.media || []);

  const handleAddMedia = () => {
    // Simulate adding media
    const newMedia: MediaItem = {
      id: `media_${Date.now()}`,
      url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop",
      alt: `${product.title} image`,
      type: "image",
      isPrimary: media.length === 0,
    };

    const updatedMedia = [...media, newMedia];
    setMedia(updatedMedia);
    onUpdate(updatedMedia);
  };

  const handleSetPrimary = (id: string) => {
    const updatedMedia = media.map((item) => ({
      ...item,
      isPrimary: item.id === id,
    }));
    setMedia(updatedMedia);
    onUpdate(updatedMedia);
  };

  const handleRemove = (id: string) => {
    const updatedMedia = media.filter((item) => item.id !== id);
    // If we removed the primary image, make the first one primary
    if (
      updatedMedia.length > 0 &&
      !updatedMedia.some((item) => item.isPrimary)
    ) {
      updatedMedia[0].isPrimary = true;
    }
    setMedia(updatedMedia);
    onUpdate(updatedMedia);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold flex items-center">
          <ImageIcon className="w-5 h-5 mr-2" />
          Media Gallery
        </CardTitle>
      </CardHeader>
      <CardContent>
        {media.length === 0 ? (
          <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center">
            <ImageIcon className="w-12 h-12 mx-auto text-slate-400 mb-4" />

            <h3 className="text-lg font-medium text-slate-900 mb-2">
              Add photos and videos
            </h3>
            <p className="text-slate-500 mb-4">
              Upload images and videos to showcase your product
            </p>
            <Button
              onClick={handleAddMedia}
              className="bg-indigo-600 hover:bg-indigo-700"
            >
              <UploadIcon className="w-4 h-4 mr-2" />
              Upload Media
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Media Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {media.map((item, index) => (
                <div
                  key={item.id}
                  draggable
                  className="relative group cursor-move border-2 border-transparent hover:border-indigo-300 rounded-lg overflow-hidden"
                >
                  <div className="aspect-square relative">
                    {item.type === "image" ? (
                      <img
                        src={item.url}
                        alt={item.alt}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-slate-100 flex items-center justify-center">
                        <PlayIcon className="w-8 h-8 text-slate-400" />
                      </div>
                    )}

                    {/* Drag Handle */}
                    <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="bg-white/90 rounded p-1">
                        <GripVerticalIcon className="w-4 h-4 text-slate-600" />
                      </div>
                    </div>

                    {/* Primary Badge */}
                    {item.isPrimary && (
                      <Badge className="absolute top-2 right-2 bg-yellow-100 text-yellow-800 border-yellow-200">
                        <StarIcon className="w-3 h-3 mr-1" />
                        Primary
                      </Badge>
                    )}

                    {/* Actions Overlay */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                      {!item.isPrimary && (
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => handleSetPrimary(item.id)}
                          className="text-xs"
                        >
                          <StarIcon className="w-3 h-3 mr-1" />
                          Primary
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleRemove(item.id)}
                      >
                        <XIcon className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>

                  {/* Alt Text Input */}
                  <div className="p-2">
                    <Input
                      value={item.alt}
                      onChange={(e) => {
                        const updatedMedia = media.map((m) =>
                          m.id === item.id ? { ...m, alt: e.target.value } : m
                        );
                        setMedia(updatedMedia);
                        onUpdate(updatedMedia);
                      }}
                      placeholder="Alt text"
                      className="text-xs"
                    />
                  </div>
                </div>
              ))}

              {/* Add Media Button */}
              <div
                onClick={handleAddMedia}
                className="aspect-square border-2 border-dashed border-slate-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-indigo-400 hover:bg-indigo-50 transition-colors"
              >
                <PlusIcon className="w-8 h-8 text-slate-400 mb-2" />

                <span className="text-sm text-slate-500">Add Media</span>
              </div>
            </div>

            {/* Media Info */}
            <div className="text-sm text-slate-500 space-y-1">
              <p>• Drag to reorder images</p>
              <p>• First image will be used as the primary thumbnail</p>
              <p>• Supported formats: JPG, PNG, MP4 (max 10MB per file)</p>
              <p>• Support for supplier-provided media uploads</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
