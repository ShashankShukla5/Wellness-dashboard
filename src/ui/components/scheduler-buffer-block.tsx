import { cn } from "@/lib/utils";

interface SchedulerBufferBlockProps {
  bufferType: "setup" | "cleanup";
  serviceName: string;
  startTime: string;
  endTime: string;
  top: number;
  height: number;
  className?: string;
}

export default function SchedulerBufferBlock({
  bufferType,
  serviceName,
  startTime,
  endTime,
  top,
  height,
  className,
}: SchedulerBufferBlockProps) {
  const isSetup = bufferType === "setup";

  return (
    <div
      className={cn(
        "absolute left-1 right-1 rounded-sm border border-dashed opacity-60 z-10",
        "bg-red-50/40",
        "border-red-200/60",
        "hover:opacity-80 transition-opacity cursor-help",
        className
      )}
      style={{
        top: `${top}px`,
        height: `${height}px`,
      }}
      title={`${isSetup ? "Setup" : "Cleanup"} buffer for ${serviceName}`}
    >
      <div className="h-full flex items-center justify-center px-2">
        <div className="text-xs text-red-600/80 font-medium text-center leading-tight">
          Time blocked by class buffer
        </div>
      </div>

      {/* Subtle pattern overlay */}
      <div
        className="absolute inset-0 opacity-15 rounded-sm"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 3px,
            #ef4444 3px,
            #ef4444 4px
          )`,
        }}
      />
    </div>
  );
}
