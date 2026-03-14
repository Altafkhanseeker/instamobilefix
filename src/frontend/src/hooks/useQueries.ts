import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  Booking,
  BookingStatus,
  CustomerInfo,
  DeviceDetails,
  PaymentDetails,
  Service,
  Technician,
  UserProfile,
} from "../backend";
import { useActor } from "./useActor";

export function useGetAllServices() {
  const { actor, isFetching } = useActor();

  return useQuery<Service[]>({
    queryKey: ["services"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllServices();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetService(id: bigint | null) {
  const { actor, isFetching } = useActor();

  return useQuery<Service | null>({
    queryKey: ["service", id?.toString()],
    queryFn: async () => {
      if (!actor || !id) return null;
      return actor.getService(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useGetAvailableTimeSlots() {
  const { actor, isFetching } = useActor();

  return useQuery<bigint[]>({
    queryKey: ["timeSlots"],
    queryFn: async () => {
      if (!actor) {
        console.log("Actor not available for time slots");
        return [];
      }
      console.log("Fetching available time slots...");
      const slots = await actor.getAvailableTimeSlots();
      console.log("Fetched time slots:", slots);
      return slots;
    },
    enabled: !!actor && !isFetching,
    staleTime: 1000 * 60, // 1 minute
    refetchOnMount: true,
    refetchOnWindowFocus: false,
  });
}

export function useCreateBooking() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      customer,
      device,
      serviceId,
      preferredTime,
    }: {
      customer: CustomerInfo;
      device: DeviceDetails;
      serviceId: bigint;
      preferredTime: bigint;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createBooking(customer, device, serviceId, preferredTime);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myBookings"] });
      queryClient.invalidateQueries({ queryKey: ["timeSlots"] });
    },
  });
}

export function useGetMyBookings() {
  const { actor, isFetching } = useActor();

  return useQuery<Booking[]>({
    queryKey: ["myBookings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyBookings();
    },
    enabled: !!actor && !isFetching,
    refetchOnWindowFocus: true,
  });
}

export function useGetBooking(id: bigint | null) {
  const { actor, isFetching } = useActor();

  return useQuery<Booking | null>({
    queryKey: ["booking", id?.toString()],
    queryFn: async () => {
      if (!actor || !id) return null;
      return actor.getBooking(id);
    },
    enabled: !!actor && !isFetching && !!id,
    refetchOnWindowFocus: true,
  });
}

export function useGetAllBookings() {
  const { actor, isFetching } = useActor();

  return useQuery<Booking[]>({
    queryKey: ["allBookings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllBookings();
    },
    enabled: !!actor && !isFetching,
    refetchOnWindowFocus: true,
  });
}

export function useGetBookingsByStatus(status: BookingStatus | null) {
  const { actor, isFetching } = useActor();

  return useQuery<Booking[]>({
    queryKey: ["bookingsByStatus", status],
    queryFn: async () => {
      if (!actor || !status) return [];
      return actor.getBookingsByStatus(status);
    },
    enabled: !!actor && !isFetching && !!status,
  });
}

export function useGetAllTechnicians() {
  const { actor, isFetching } = useActor();

  return useQuery<Technician[]>({
    queryKey: ["technicians"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllTechnicians();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAssignTechnician() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      bookingId,
      technicianId,
    }: { bookingId: bigint; technicianId: bigint }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.assignTechnician(bookingId, technicianId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allBookings"] });
      queryClient.invalidateQueries({ queryKey: ["bookingsByStatus"] });
      queryClient.invalidateQueries({ queryKey: ["booking"] });
      queryClient.invalidateQueries({ queryKey: ["technicians"] });
    },
  });
}

export function useUpdateBookingStatus() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      bookingId,
      status,
    }: { bookingId: bigint; status: BookingStatus }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateBookingStatus(bookingId, status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allBookings"] });
      queryClient.invalidateQueries({ queryKey: ["bookingsByStatus"] });
      queryClient.invalidateQueries({ queryKey: ["booking"] });
      queryClient.invalidateQueries({ queryKey: ["myBookings"] });
      queryClient.invalidateQueries({ queryKey: ["technicians"] });
    },
  });
}

export function useRecordPayment() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      bookingId,
      payment,
    }: { bookingId: bigint; payment: PaymentDetails }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.recordPayment(bookingId, payment);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allBookings"] });
      queryClient.invalidateQueries({ queryKey: ["booking"] });
      queryClient.invalidateQueries({ queryKey: ["myBookings"] });
    },
  });
}

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ["currentUserProfile"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error("Actor not available");
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["currentUserProfile"] });
    },
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}
