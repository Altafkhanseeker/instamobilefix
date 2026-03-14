import { Badge } from "@/components/ui/badge";
import { BookingStatus } from "../backend";

interface BookingStatusBadgeProps {
  status: BookingStatus;
}

export default function BookingStatusBadge({
  status,
}: BookingStatusBadgeProps) {
  const getStatusConfig = (status: BookingStatus) => {
    switch (status) {
      case BookingStatus.pending:
        return {
          label: "Pending",
          className: "bg-warning text-warning-foreground",
        };
      case BookingStatus.assigned:
        return { label: "Assigned", className: "bg-chart-3 text-white" };
      case BookingStatus.technicianEnRoute:
        return {
          label: "En Route",
          className: "bg-chart-4 text-warning-foreground",
        };
      case BookingStatus.inProgress:
        return {
          label: "In Progress",
          className: "bg-primary text-primary-foreground",
        };
      case BookingStatus.completed:
        return {
          label: "Completed",
          className: "bg-success text-success-foreground",
        };
      case BookingStatus.cancelled:
        return {
          label: "Cancelled",
          className: "bg-destructive text-destructive-foreground",
        };
      default:
        return { label: status, className: "" };
    }
  };

  const config = getStatusConfig(status);

  return <Badge className={config.className}>{config.label}</Badge>;
}
