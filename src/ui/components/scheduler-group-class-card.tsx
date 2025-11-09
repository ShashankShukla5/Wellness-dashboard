import { Badge } from "@/components/ui/badge";
import { calculateAppointmentPosition } from "@/ui/data/scheduler-data";
import { practitioners } from "@/ui/data/scheduler-data";

interface SchedulerGroupClassCardProps {
  session: {
    id: string;
    service_id: string;
    start: string;
    end: string;
    instructor_ids: string[];
    room_id?: string;
    capacity: number;
    booked_count: number;
    locationId: string;
  };
  serviceName: string;
  onClick: () => void;
}

export default function SchedulerGroupClassCard({
  session,
  serviceName,
  onClick,
}: SchedulerGroupClassCardProps) {
  // Calculate duration from start and end times
  const [startHours, startMinutes] = session.start.split(":").map(Number);
  const [endHours, endMinutes] = session.end.split(":").map(Number);
  const duration =
    endHours * 60 + endMinutes - (startHours * 60 + startMinutes);

  const position = calculateAppointmentPosition(session.start, duration);
  const remaining = session.capacity - session.booked_count;
  const isFull = remaining === 0;

  // Get instructor info
  const instructor = practitioners.find((p) =>
    session.instructor_ids.includes(p.id)
  );
  const instructorName = instructor?.name || "TBD";
  const instructorAvatar =
    instructor?.avatar || "https://github.com/polymet-ai.png";

  const getCapacityBadge = () => {
    if (isFull) {
      return (
        <Badge
          variant="secondary"
          className="bg-red-100 text-red-700 border-red-200 text-xs font-medium"
        >
          Full
        </Badge>
      );
    } else {
      return (
        <Badge
          variant="secondary"
          className="bg-slate-100 text-slate-700 border-slate-200 text-xs font-medium"
        >
          {session.booked_count}/{session.capacity}
        </Badge>
      );
    }
  };

  return (
    <div
      className={`absolute left-1 right-1 rounded-lg border shadow-sm transition-all cursor-pointer z-20 ${
        isFull
          ? "bg-slate-50 border-slate-300 opacity-75"
          : "bg-indigo-50 border-indigo-200 hover:shadow-md hover:bg-indigo-100"
      }`}
      style={{
        top: `${position.top}px`,
        height: `${Math.max(position.height, 60)}px`,
      }}
      onClick={onClick}
    >
      <div className="p-3 h-full flex flex-col justify-center space-y-2">
        {/* Header row: Class pill + Name + Capacity badge */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 min-w-0 flex-1">
            <Badge className="bg-indigo-600 text-white text-xs px-2 py-0.5 font-medium shrink-0">
              Class
            </Badge>
            <span className="text-sm font-medium text-slate-900 truncate">
              {serviceName}
            </span>
          </div>
          {getCapacityBadge()}
        </div>

        {/* Subline: Instructor + Time */}
        <div className="flex items-center space-x-2 text-xs text-slate-600">
          <img
            src={instructorAvatar}
            alt={instructorName}
            className="w-4 h-4 rounded-full shrink-0"
          />

          <span className="truncate">
            {instructorName} • {session.start} - {session.end}
          </span>
        </div>
      </div>
    </div>
  );
}
