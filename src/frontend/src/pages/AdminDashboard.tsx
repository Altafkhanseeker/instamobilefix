import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LayoutDashboard, Loader2, Users } from "lucide-react";
import { useState } from "react";
import { BookingStatus } from "../backend";
import BookingsTable from "../components/admin/BookingsTable";
import TechniciansPanel from "../components/admin/TechniciansPanel";
import AdminGuard from "../components/auth/AdminGuard";
import AuthGuard from "../components/auth/AuthGuard";
import {
  useGetAllBookings,
  useGetAllServices,
  useGetAllTechnicians,
} from "../hooks/useQueries";

export default function AdminDashboard() {
  return (
    <AuthGuard>
      <AdminGuard>
        <AdminDashboardContent />
      </AdminGuard>
    </AuthGuard>
  );
}

function AdminDashboardContent() {
  const { data: bookings, isLoading: bookingsLoading } = useGetAllBookings();
  const { data: technicians, isLoading: techniciansLoading } =
    useGetAllTechnicians();
  const { data: services } = useGetAllServices();
  const [statusFilter, setStatusFilter] = useState<BookingStatus | "all">(
    "all",
  );

  const filteredBookings =
    bookings?.filter((b) =>
      statusFilter === "all" ? true : b.status === statusFilter,
    ) || [];

  const stats = {
    total: bookings?.length || 0,
    pending:
      bookings?.filter((b) => b.status === BookingStatus.pending).length || 0,
    inProgress:
      bookings?.filter(
        (b) =>
          b.status === BookingStatus.inProgress ||
          b.status === BookingStatus.assigned ||
          b.status === BookingStatus.technicianEnRoute,
      ).length || 0,
    completed:
      bookings?.filter((b) => b.status === BookingStatus.completed).length || 0,
  };

  if (bookingsLoading || techniciansLoading) {
    return (
      <div className="container py-16 flex justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container py-16">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <LayoutDashboard className="h-6 w-6 text-primary" />
          </div>
          <h1 className="text-4xl font-bold">Admin Dashboard</h1>
        </div>
        <p className="text-lg text-muted-foreground">
          Manage bookings, technicians, and services
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Total Bookings</CardDescription>
            <CardTitle className="text-3xl">{stats.total}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Pending</CardDescription>
            <CardTitle className="text-3xl text-warning">
              {stats.pending}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>In Progress</CardDescription>
            <CardTitle className="text-3xl text-primary">
              {stats.inProgress}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Completed</CardDescription>
            <CardTitle className="text-3xl text-success">
              {stats.completed}
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      <Tabs defaultValue="bookings" className="space-y-6">
        <TabsList>
          <TabsTrigger value="bookings" className="flex items-center gap-2">
            <LayoutDashboard className="h-4 w-4" />
            Bookings
          </TabsTrigger>
          <TabsTrigger value="technicians" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            Technicians
          </TabsTrigger>
        </TabsList>

        <TabsContent value="bookings">
          <BookingsTable
            bookings={filteredBookings}
            services={services || []}
            technicians={technicians || []}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
          />
        </TabsContent>

        <TabsContent value="technicians">
          <TechniciansPanel technicians={technicians || []} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
