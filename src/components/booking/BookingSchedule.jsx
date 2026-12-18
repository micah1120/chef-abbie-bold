import { Clock } from "lucide-react";
import { startOfDay } from "date-fns";
import { Calendar } from "@/components/ui/calendar";

const TIMES = ["11:00 AM", "12:30 PM", "2:00 PM", "4:00 PM", "5:30 PM", "6:30 PM", "7:30 PM"];

function isPastDay(day) {
  return startOfDay(day) < startOfDay(new Date());
}

export default function BookingSchedule({ date, time, onDate, onTime }) {
  return (
    <div className="grid sm:grid-cols-[auto_1fr] gap-6">
      <div className="booking-calendar rounded-lg border border-border w-fit">
        <Calendar mode="single" selected={date} onSelect={onDate} disabled={isPastDay} />
      </div>
      <div>
        <p className="text-xs text-muted-foreground mb-3">Every day is open, including Sunday. Past dates stay closed.</p>
        <p className="text-xs text-muted-foreground flex items-center gap-2 mb-3">
          <Clock className="w-3.5 h-3.5" /> Preferred start time
        </p>
        <div className="grid grid-cols-2 gap-2">
          {TIMES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => onTime(t)}
              data-selected={time === t ? "true" : "false"}
              className={`booking-time-slot rounded-full border px-3 py-2 text-sm transition-colors ${
                time === t ? "bg-primary border-primary text-primary-foreground" : "border-border hover:border-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}