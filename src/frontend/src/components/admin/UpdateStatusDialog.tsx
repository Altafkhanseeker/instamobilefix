import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { BookingStatus } from "../../backend";
import type { Booking } from "../../backend";
import { useUpdateBookingStatus } from "../../hooks/useQueries";

interface UpdateStatusDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  booking: Booking;
}

const statusOptions: { value: BookingStatus; label: string }[] = [
  { value: BookingStatus.pending, label: "Pending" },
  { value: BookingStatus.assigned, label: "Assigned" },
  { value: BookingStatus.technicianEnRoute, label: "Technician En Route" },
  { value: BookingStatus.inProgress, label: "In Progress" },
  { value: BookingStatus.completed, label: "Completed" },
  { value: BookingStatus.cancelled, label: "Cancelled" },
];

export default function UpdateStatusDialog({
  open,
  onOpenChange,
  booking,
}: UpdateStatusDialogProps) {
  const [selectedStatus, setSelectedStatus] = useState<BookingStatus>(
    booking.status,
  );
  const updateStatus = useUpdateBookingStatus();

  const handleSubmit = async () => {
    try {
      await updateStatus.mutateAsync({
        bookingId: booking.id,
        status: selectedStatus,
      });
      toast.success("Status updated successfully");
      onOpenChange(false);
    } catch (error) {
      console.error("Update error:", error);
      toast.error("Failed to update status");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Update Booking Status</DialogTitle>
          <DialogDescription>
            Change the status for booking #{booking.id.toString()}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>New Status</Label>
            <Select
              value={selectedStatus}
              onValueChange={(value) =>
                setSelectedStatus(value as BookingStatus)
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {statusOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={updateStatus.isPending}>
            {updateStatus.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Updating...
              </>
            ) : (
              "Update Status"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
