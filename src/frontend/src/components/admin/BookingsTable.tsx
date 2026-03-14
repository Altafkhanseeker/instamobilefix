import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DollarSign, RefreshCw, UserCog } from "lucide-react";
import { useState } from "react";
import { BookingStatus } from "../../backend";
import type { Booking, Service, Technician } from "../../backend";
import BookingStatusBadge from "../BookingStatusBadge";
import AssignTechnicianDialog from "./AssignTechnicianDialog";
import RecordPaymentDialog from "./RecordPaymentDialog";
import UpdateStatusDialog from "./UpdateStatusDialog";

interface BookingsTableProps {
  bookings: Booking[];
  services: Service[];
  technicians: Technician[];
  statusFilter: BookingStatus | "all";
  onStatusFilterChange: (status: BookingStatus | "all") => void;
}

export default function BookingsTable({
  bookings,
  services,
  technicians,
  statusFilter,
  onStatusFilterChange,
}: BookingsTableProps) {
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [assignDialogOpen, setAssignDialogOpen] = useState(false);
  const [statusDialogOpen, setStatusDialogOpen] = useState(false);
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);

  const getServiceName = (serviceId: bigint) => {
    const service = services.find(
      (s) => s.id.toString() === serviceId.toString(),
    );
    return service?.name || "Unknown";
  };

  const getTechnicianName = (technicianId?: bigint) => {
    if (!technicianId) return "-";
    const technician = technicians.find(
      (t) => t.id.toString() === technicianId.toString(),
    );
    return technician?.name || "Unknown";
  };

  const handleAssign = (booking: Booking) => {
    setSelectedBooking(booking);
    setAssignDialogOpen(true);
  };

  const handleUpdateStatus = (booking: Booking) => {
    setSelectedBooking(booking);
    setStatusDialogOpen(true);
  };

  const handleRecordPayment = (booking: Booking) => {
    setSelectedBooking(booking);
    setPaymentDialogOpen(true);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>All Bookings</CardTitle>
              <CardDescription>
                Manage and track all repair bookings
              </CardDescription>
            </div>
            <Select
              value={statusFilter}
              onValueChange={(value) =>
                onStatusFilterChange(value as BookingStatus | "all")
              }
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Bookings</SelectItem>
                <SelectItem value={BookingStatus.pending}>Pending</SelectItem>
                <SelectItem value={BookingStatus.assigned}>Assigned</SelectItem>
                <SelectItem value={BookingStatus.technicianEnRoute}>
                  En Route
                </SelectItem>
                <SelectItem value={BookingStatus.inProgress}>
                  In Progress
                </SelectItem>
                <SelectItem value={BookingStatus.completed}>
                  Completed
                </SelectItem>
                <SelectItem value={BookingStatus.cancelled}>
                  Cancelled
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Service</TableHead>
                  <TableHead>Device</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Technician</TableHead>
                  <TableHead>Payment</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bookings.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={8}
                      className="text-center text-muted-foreground"
                    >
                      No bookings found
                    </TableCell>
                  </TableRow>
                ) : (
                  bookings
                    .sort((a, b) => Number(b.createdAt - a.createdAt))
                    .map((booking) => (
                      <TableRow key={booking.id.toString()}>
                        <TableCell className="font-medium">
                          #{booking.id.toString()}
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">
                              {booking.customer.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {booking.customer.phone}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          {getServiceName(booking.serviceId)}
                        </TableCell>
                        <TableCell>
                          {booking.device.brand} {booking.device.model}
                        </TableCell>
                        <TableCell>
                          <BookingStatusBadge status={booking.status} />
                        </TableCell>
                        <TableCell>
                          {getTechnicianName(booking.technicianId)}
                        </TableCell>
                        <TableCell>
                          {booking.payment ? "✓ Paid" : "-"}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            {!booking.technicianId &&
                              booking.status === BookingStatus.pending && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleAssign(booking)}
                                >
                                  <UserCog className="h-4 w-4" />
                                </Button>
                              )}
                            {booking.status !== BookingStatus.completed &&
                              booking.status !== BookingStatus.cancelled && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleUpdateStatus(booking)}
                                >
                                  <RefreshCw className="h-4 w-4" />
                                </Button>
                              )}
                            {booking.status === BookingStatus.completed &&
                              !booking.payment && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleRecordPayment(booking)}
                                >
                                  <DollarSign className="h-4 w-4" />
                                </Button>
                              )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {selectedBooking && (
        <>
          <AssignTechnicianDialog
            open={assignDialogOpen}
            onOpenChange={setAssignDialogOpen}
            booking={selectedBooking}
            technicians={technicians}
          />
          <UpdateStatusDialog
            open={statusDialogOpen}
            onOpenChange={setStatusDialogOpen}
            booking={selectedBooking}
          />
          <RecordPaymentDialog
            open={paymentDialogOpen}
            onOpenChange={setPaymentDialogOpen}
            booking={selectedBooking}
          />
        </>
      )}
    </>
  );
}
