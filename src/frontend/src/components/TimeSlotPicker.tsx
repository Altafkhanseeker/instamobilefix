import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Calendar, Clock } from "lucide-react";

interface TimeSlotPickerProps {
  slots: bigint[];
  selectedSlot: bigint | null;
  onSelectSlot: (slot: bigint) => void;
  required?: boolean;
}

export default function TimeSlotPicker({
  slots,
  selectedSlot,
  onSelectSlot,
  required = false,
}: TimeSlotPickerProps) {
  const formatTimeSlot = (timestamp: bigint) => {
    // Convert nanoseconds to milliseconds
    const date = new Date(Number(timestamp) / 1000000);
    const dateStr = date.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
    const timeStr = date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
    return { date: dateStr, time: timeStr };
  };

  console.log("TimeSlotPicker received slots:", slots);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Select Preferred Time Slot
          {required && <span className="text-destructive">*</span>}
        </CardTitle>
        <CardDescription>
          Choose when you'd like our technician to visit
        </CardDescription>
      </CardHeader>
      <CardContent>
        {slots.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">
            No available time slots at the moment
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {slots.map((slot) => {
              const { date, time } = formatTimeSlot(slot);
              const isSelected = selectedSlot?.toString() === slot.toString();

              return (
                <Button
                  key={slot.toString()}
                  type="button"
                  variant={isSelected ? "default" : "outline"}
                  className="h-auto py-3 px-4 flex flex-col items-start"
                  onClick={() => {
                    console.log("Selected time slot:", slot);
                    onSelectSlot(slot);
                  }}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Calendar className="h-4 w-4" />
                    <span className="font-medium">{date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span className="text-sm">{time}</span>
                  </div>
                </Button>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
