import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Link, useNavigate, useParams } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import BookingStatusBadge from "../components/BookingStatusBadge";
import { useGetBooking } from "../hooks/useQueries";

export default function BookingConfirmation() {
  const { id } = useParams({ strict: false }) as { id: string };
  const navigate = useNavigate();
  const { data: booking, isLoading } = useGetBooking(id ? BigInt(id) : null);

  if (isLoading) {
    return (
      <div className="container max-w-2xl py-16 flex justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="container max-w-2xl py-16">
        <Card>
          <CardContent className="pt-6 text-center">
            <p className="text-muted-foreground">Booking not found</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container max-w-2xl py-16">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-success/10 mb-4">
          <CheckCircle2 className="h-8 w-8 text-success" />
        </div>
        <h1 className="text-4xl font-bold mb-2">Booking Confirmed!</h1>
        <p className="text-lg text-muted-foreground">
          Your repair request has been received
        </p>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Booking #{booking.id.toString()}</CardTitle>
            <BookingStatusBadge status={booking.status} />
          </div>
          <CardDescription>
            Created on{" "}
            {new Date(Number(booking.createdAt) / 1000000).toLocaleDateString()}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">Device Information</h3>
            <p className="text-sm text-muted-foreground">
              {booking.device.brand} {booking.device.model}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              {booking.device.issueDescription}
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Preferred Time</h3>
            <p className="text-sm text-muted-foreground">
              {new Date(Number(booking.preferredTime) / 1000000).toLocaleString(
                "en-IN",
              )}
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Service Location</h3>
            <p className="text-sm text-muted-foreground">
              {booking.customer.address.street}, {booking.customer.address.city}
              , {booking.customer.address.state} -{" "}
              {booking.customer.address.pinCode}
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="mb-6 bg-accent/50">
        <CardContent className="pt-6">
          <h3 className="font-semibold mb-2">What's Next?</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• Our team will review your booking and assign a technician</li>
            <li>• You'll be notified once a technician is assigned</li>
            <li>
              • The technician will visit your location at the scheduled time
            </li>
            <li>• Payment will be collected after service completion</li>
          </ul>
        </CardContent>
      </Card>

      <div className="flex flex-col sm:flex-row gap-4">
        <Button
          variant="outline"
          className="flex-1"
          onClick={() => navigate({ to: "/bookings/$id", params: { id } })}
        >
          View Booking Details
        </Button>
        <Link to="/my-bookings" className="flex-1">
          <Button className="w-full">
            View All Bookings
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
