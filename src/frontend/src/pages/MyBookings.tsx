import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useNavigate } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Calendar, Loader2, Smartphone } from "lucide-react";
import BookingStatusBadge from "../components/BookingStatusBadge";
import AuthGuard from "../components/auth/AuthGuard";
import { useGetAllServices, useGetMyBookings } from "../hooks/useQueries";

export default function MyBookings() {
  return (
    <AuthGuard>
      <MyBookingsContent />
    </AuthGuard>
  );
}

function MyBookingsContent() {
  const navigate = useNavigate();
  const { data: bookings, isLoading } = useGetMyBookings();
  const { data: services } = useGetAllServices();

  const getServiceName = (serviceId: bigint) => {
    const service = services?.find(
      (s) => s.id.toString() === serviceId.toString(),
    );
    return service?.name || "Unknown Service";
  };

  if (isLoading) {
    return (
      <div className="container py-16 flex justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container max-w-4xl py-16">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4">
          <Calendar className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-4xl font-bold mb-2">My Bookings</h1>
        <p className="text-lg text-muted-foreground">
          Track your repair requests
        </p>
      </div>

      {!bookings || bookings.length === 0 ? (
        <Card>
          <CardContent className="pt-6 text-center py-12">
            <Smartphone className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground mb-4">
              You haven't made any bookings yet
            </p>
            <Link to="/book">
              <Button>Book Your First Repair</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {bookings
            .sort((a, b) => Number(b.createdAt - a.createdAt))
            .map((booking) => (
              <Card
                key={booking.id.toString()}
                className="hover:shadow-medium transition-shadow"
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl">
                        Booking #{booking.id.toString()}
                      </CardTitle>
                      <CardDescription>
                        {getServiceName(booking.serviceId)}
                      </CardDescription>
                    </div>
                    <BookingStatusBadge status={booking.status} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Device
                      </p>
                      <p className="text-sm">
                        {booking.device.brand} {booking.device.model}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Scheduled Time
                      </p>
                      <p className="text-sm">
                        {new Date(
                          Number(booking.preferredTime) / 1000000,
                        ).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full md:w-auto"
                    onClick={() =>
                      navigate({
                        to: "/bookings/$id",
                        params: { id: booking.id.toString() },
                      })
                    }
                  >
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
        </div>
      )}
    </div>
  );
}
