import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useParams } from "@tanstack/react-router";
import {
  Calendar,
  Loader2,
  MapPin,
  Smartphone,
  User,
  Wrench,
} from "lucide-react";
import BookingStatusBadge from "../components/BookingStatusBadge";
import PaymentStatus from "../components/PaymentStatus";
import {
  useGetAllServices,
  useGetAllTechnicians,
  useGetBooking,
} from "../hooks/useQueries";

export default function BookingDetails() {
  const { id } = useParams({ strict: false }) as { id: string };
  const { data: booking, isLoading } = useGetBooking(id ? BigInt(id) : null);
  const { data: services } = useGetAllServices();
  const { data: technicians } = useGetAllTechnicians();

  const getServiceName = (serviceId: bigint) => {
    const service = services?.find(
      (s) => s.id.toString() === serviceId.toString(),
    );
    return service?.name || "Unknown Service";
  };

  const getTechnicianName = (technicianId?: bigint) => {
    if (!technicianId) return null;
    const technician = technicians?.find(
      (t) => t.id.toString() === technicianId.toString(),
    );
    return technician
      ? `${technician.name} (${technician.phone})`
      : "Unknown Technician";
  };

  if (isLoading) {
    return (
      <div className="container max-w-4xl py-16 flex justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="container max-w-4xl py-16">
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-muted-foreground">Booking not found</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container max-w-4xl py-16">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-4xl font-bold">
            Booking #{booking.id.toString()}
          </h1>
          <BookingStatusBadge status={booking.status} />
        </div>
        <p className="text-muted-foreground">
          Created on{" "}
          {new Date(Number(booking.createdAt) / 1000000).toLocaleDateString(
            "en-IN",
          )}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Smartphone className="h-5 w-5" />
              Service Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-sm text-muted-foreground">Service</p>
              <p className="font-medium">{getServiceName(booking.serviceId)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Device</p>
              <p className="font-medium">
                {booking.device.brand} {booking.device.model}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Issue</p>
              <p className="text-sm">{booking.device.issueDescription}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Schedule
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-sm text-muted-foreground">Preferred Time</p>
              <p className="font-medium">
                {new Date(
                  Number(booking.preferredTime) / 1000000,
                ).toLocaleString("en-IN")}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Last Updated</p>
              <p className="text-sm">
                {new Date(Number(booking.updatedAt) / 1000000).toLocaleString(
                  "en-IN",
                )}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Customer Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-sm text-muted-foreground">Name</p>
              <p className="font-medium">{booking.customer.name}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Phone</p>
              <p className="font-medium">{booking.customer.phone}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Service Location
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm">
              {booking.customer.address.street}
              <br />
              {booking.customer.address.city}, {booking.customer.address.state}
              <br />
              {booking.customer.address.pinCode}
            </p>
          </CardContent>
        </Card>

        {booking.technicianId && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wrench className="h-5 w-5" />
                Assigned Technician
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-medium">
                {getTechnicianName(booking.technicianId)}
              </p>
            </CardContent>
          </Card>
        )}

        <PaymentStatus payment={booking.payment} />
      </div>
    </div>
  );
}
