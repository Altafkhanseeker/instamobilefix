import Map "mo:core/Map";
import Set "mo:core/Set";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Text "mo:core/Text";
import List "mo:core/List";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Array "mo:core/Array";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type Service = {
    id : Nat;
    name : Text;
    description : Text;
    basePrice : Nat;
  };

  public type DeviceDetails = {
    brand : Text;
    model : Text;
    issueDescription : Text;
  };

  public type Address = {
    street : Text;
    city : Text;
    state : Text;
    pinCode : Text;
  };

  public type CustomerInfo = {
    name : Text;
    phone : Text;
    address : Address;
  };

  public type BookingStatus = {
    #pending;
    #assigned;
    #technicianEnRoute;
    #inProgress;
    #completed;
    #cancelled;
  };

  public type PaymentMethod = {
    #cash;
    #upi;
    #card;
  };

  public type PaymentDetails = {
    amount : Nat;
    method : PaymentMethod;
    timestamp : Time.Time;
  };

  public type Technician = {
    id : Nat;
    name : Text;
    phone : Text;
    available : Bool;
  };

  public type Booking = {
    id : Nat;
    customerId : Principal;
    customer : CustomerInfo;
    device : DeviceDetails;
    serviceId : Nat;
    preferredTime : Time.Time;
    status : BookingStatus;
    technicianId : ?Nat;
    payment : ?PaymentDetails;
    createdAt : Time.Time;
    updatedAt : Time.Time;
  };

  public type UserProfile = {
    name : Text;
    phone : Text;
    address : Address;
  };

  module Booking {
    public func compareByCreatedAt(b1 : Booking, b2 : Booking) : Order.Order {
      Int.compare(b1.createdAt, b2.createdAt);
    };
    public func compareByStatus(b1 : Booking, b2 : Booking) : Order.Order {
      switch (b1.status, b2.status) {
        case (#pending, #assigned) { #less };
        case (#assigned, #pending) { #greater };
        case (_) { compareByCreatedAt(b1, b2) };
      };
    };
  };

  let services = Map.empty<Nat, Service>();
  let bookings = Map.empty<Nat, Booking>();
  let technicians = Map.empty<Nat, Technician>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  var nextBookingId = 1;

  let technicianCount : Nat = 5;

  let defaultCity = "Faridabad";
  let defaultState = "Haryana";
  let defaultPinCode = "121001";

  public shared ({ caller }) func addService(service : Service) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add services");
    };
    services.add(service.id, service);
  };

  public shared ({ caller }) func createBooking(
    customer : CustomerInfo,
    device : DeviceDetails,
    serviceId : Nat,
    preferredTime : Time.Time,
  ) : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can create bookings");
    };

    let bookingId = nextBookingId;
    nextBookingId += 1;

    let newBooking : Booking = {
      id = bookingId;
      customerId = caller;
      customer;
      device;
      serviceId;
      preferredTime;
      status = #pending;
      technicianId = null;
      payment = null;
      createdAt = Time.now();
      updatedAt = Time.now();
    };

    bookings.add(bookingId, newBooking);
    bookingId;
  };

  public shared ({ caller }) func assignTechnician(bookingId : Nat, technicianId : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admin can assign technician");
    };

    switch (bookings.get(bookingId)) {
      case (null) { Runtime.trap("Booking not found") };
      case (?booking) {
        let technician = technicians.get(technicianId);
        switch (technician) {
          case (null) { Runtime.trap("Technician not found") };
          case (?tech) {
            let updatedBooking : Booking = {
              booking with
              status = #assigned;
              technicianId = ?technicianId;
              updatedAt = Time.now();
            };
            bookings.add(bookingId, updatedBooking);

            let updatedTechnician : Technician = {
              tech with available = false;
            };
            technicians.add(technicianId, updatedTechnician);
          };
        };
      };
    };
  };

  public shared ({ caller }) func updateBookingStatus(bookingId : Nat, status : BookingStatus) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admin can update status");
    };

    switch (bookings.get(bookingId)) {
      case (null) { Runtime.trap("Booking not found") };
      case (?booking) {
        let updatedBooking : Booking = {
          booking with status;
          updatedAt = Time.now();
        };
        bookings.add(bookingId, updatedBooking);

        switch (status) {
          case (#completed or #cancelled) {
            switch (booking.technicianId) {
              case (null) {};
              case (?tid) {
                switch (technicians.get(tid)) {
                  case (null) {};
                  case (?tech) {
                    let updatedTech : Technician = {
                      tech with available = true;
                    };
                    technicians.add(tid, updatedTech);
                  };
                };
              };
            };
          };
          case (_) {};
        };
      };
    };
  };

  public shared ({ caller }) func recordPayment(bookingId : Nat, payment : PaymentDetails) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admin can record payment");
    };

    switch (bookings.get(bookingId)) {
      case (null) { Runtime.trap("Booking not found") };
      case (?booking) {
        let updatedBooking : Booking = {
          booking with
          payment = ?payment;
          updatedAt = Time.now();
        };
        bookings.add(bookingId, updatedBooking);
      };
    };
  };

  public query ({ caller }) func getService(id : Nat) : async Service {
    switch (services.get(id)) {
      case (null) { Runtime.trap("Service not found") };
      case (?service) { service };
    };
  };

  public query ({ caller }) func getAllServices() : async [Service] {
    services.values().toArray();
  };

  public query ({ caller }) func getBooking(id : Nat) : async Booking {
    switch (bookings.get(id)) {
      case (null) { Runtime.trap("Booking not found") };
      case (?booking) {
        if (caller != booking.customerId and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only view your own bookings");
        };
        booking;
      };
    };
  };

  public query ({ caller }) func getAllBookings() : async [Booking] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view all bookings");
    };
    bookings.values().toArray();
  };

  public query ({ caller }) func getMyBookings() : async [Booking] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view their bookings");
    };
    bookings.values().toArray().filter(
      func(b : Booking) : Bool { b.customerId == caller }
    );
  };

  public query ({ caller }) func getBookingsByStatus(status : BookingStatus) : async [Booking] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can filter bookings by status");
    };
    bookings.values().toArray().filter(
      func(b : Booking) : Bool { b.status == status }
    );
  };

  public shared ({ caller }) func addTechnician(tech : Technician) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admin can add technician");
    };
    if (tech.id > technicianCount) { Runtime.trap("Technician limit reached") };
    technicians.add(tech.id, tech);
  };

  public query ({ caller }) func getTechnician(id : Nat) : async Technician {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view technician details");
    };
    switch (technicians.get(id)) {
      case (null) { Runtime.trap("Technician not found") };
      case (?tech) { tech };
    };
  };

  public query ({ caller }) func getAllTechnicians() : async [Technician] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view all technicians");
    };
    technicians.values().toArray();
  };

  public query ({ caller }) func getAvailableTimeSlots() : async [Time.Time] {
    let now = Time.now();
    var slots = List.empty<Time.Time>();

    let startTime = now + (2 * 60 * 60 * 1000000000);
    var i = 0;
    while (i < 10) {
      slots.put(i, startTime + (i * 2 * 60 * 60 * 1000000000));
      i += 1;
    };

    let bookedSlots = Set.empty<Time.Time>();
    for (booking in bookings.values()) {
      if (booking.status == #assigned or booking.status == #technicianEnRoute or booking.status == #inProgress) {
        bookedSlots.add(booking.preferredTime);
      };
    };

    slots.toArray().filter(
      func(time : Time.Time) : Bool {
        not bookedSlots.contains(time);
      }
    );
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };
};
