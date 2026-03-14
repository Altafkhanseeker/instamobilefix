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
import type { Booking, Technician } from "../../backend";
import { useAssignTechnician } from "../../hooks/useQueries";

interface AssignTechnicianDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  booking: Booking;
  technicians: Technician[];
}

export default function AssignTechnicianDialog({
  open,
  onOpenChange,
  booking,
  technicians,
}: AssignTechnicianDialogProps) {
  const [selectedTechnicianId, setSelectedTechnicianId] = useState<string>("");
  const assignTechnician = useAssignTechnician();

  const availableTechnicians = technicians.filter((t) => t.available);

  const handleSubmit = async () => {
    if (!selectedTechnicianId) {
      toast.error("Please select a technician");
      return;
    }

    try {
      await assignTechnician.mutateAsync({
        bookingId: booking.id,
        technicianId: BigInt(selectedTechnicianId),
      });
      toast.success("Technician assigned successfully");
      onOpenChange(false);
      setSelectedTechnicianId("");
    } catch (error) {
      console.error("Assign error:", error);
      toast.error("Failed to assign technician");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Assign Technician</DialogTitle>
          <DialogDescription>
            Select a technician for booking #{booking.id.toString()}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>Available Technicians</Label>
            <Select
              value={selectedTechnicianId}
              onValueChange={setSelectedTechnicianId}
            >
              <SelectTrigger>
                <SelectValue placeholder="Choose a technician" />
              </SelectTrigger>
              <SelectContent>
                {availableTechnicians.map((tech) => (
                  <SelectItem
                    key={tech.id.toString()}
                    value={tech.id.toString()}
                  >
                    {tech.name} - {tech.phone}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {availableTechnicians.length === 0 && (
              <p className="text-sm text-muted-foreground">
                No available technicians
              </p>
            )}
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={assignTechnician.isPending || !selectedTechnicianId}
          >
            {assignTechnician.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Assigning...
              </>
            ) : (
              "Assign"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
