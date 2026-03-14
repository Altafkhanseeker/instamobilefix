import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface DeviceDetails {
    model: string;
    issueDescription: string;
    brand: string;
}
export interface Address {
    street: string;
    city: string;
    state: string;
    pinCode: string;
}
export type Time = bigint;
export interface Service {
    id: bigint;
    name: string;
    description: string;
    basePrice: bigint;
}
export interface PaymentDetails {
    method: PaymentMethod;
    timestamp: Time;
    amount: bigint;
}
export interface CustomerInfo {
    name: string;
    address: Address;
    phone: string;
}
export interface Booking {
    id: bigint;
    status: BookingStatus;
    customer: CustomerInfo;
    createdAt: Time;
    device: DeviceDetails;
    updatedAt: Time;
    technicianId?: bigint;
    preferredTime: Time;
    customerId: Principal;
    serviceId: bigint;
    payment?: PaymentDetails;
}
export interface UserProfile {
    name: string;
    address: Address;
    phone: string;
}
export interface Technician {
    id: bigint;
    name: string;
    available: boolean;
    phone: string;
}
export enum BookingStatus {
    assigned = "assigned",
    cancelled = "cancelled",
    pending = "pending",
    completed = "completed",
    technicianEnRoute = "technicianEnRoute",
    inProgress = "inProgress"
}
export enum PaymentMethod {
    upi = "upi",
    card = "card",
    cash = "cash"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addService(service: Service): Promise<void>;
    addTechnician(tech: Technician): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    assignTechnician(bookingId: bigint, technicianId: bigint): Promise<void>;
    createBooking(customer: CustomerInfo, device: DeviceDetails, serviceId: bigint, preferredTime: Time): Promise<bigint>;
    getAllBookings(): Promise<Array<Booking>>;
    getAllServices(): Promise<Array<Service>>;
    getAllTechnicians(): Promise<Array<Technician>>;
    getAvailableTimeSlots(): Promise<Array<Time>>;
    getBooking(id: bigint): Promise<Booking>;
    getBookingsByStatus(status: BookingStatus): Promise<Array<Booking>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getMyBookings(): Promise<Array<Booking>>;
    getService(id: bigint): Promise<Service>;
    getTechnician(id: bigint): Promise<Technician>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    recordPayment(bookingId: bigint, payment: PaymentDetails): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateBookingStatus(bookingId: bigint, status: BookingStatus): Promise<void>;
}
