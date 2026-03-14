import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "@tanstack/react-router";
import { Loader2, Smartphone } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import AuthGuard from "../components/auth/AuthGuard";
import { useCreateBooking, useGetCallerUserProfile } from "../hooks/useQueries";

export default function BookingPage() {
  return (
    <AuthGuard>
      <BookingPageContent />
    </AuthGuard>
  );
}

function BookingPageContent() {
  const navigate = useNavigate();
  const { data: userProfile } = useGetCallerUserProfile();
  const createBooking = useCreateBooking();

  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [issueDescription, setIssueDescription] = useState("");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("Faridabad");
  const [state, setState] = useState("Haryana");
  const [pinCode, setPinCode] = useState("121001");

  useEffect(() => {
    if (userProfile) {
      setName(userProfile.name);
      setPhone(userProfile.phone);
      setStreet(userProfile.address.street);
      setCity(userProfile.address.city);
      setState(userProfile.address.state);
      setPinCode(userProfile.address.pinCode);
    }
  }, [userProfile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Trim all fields and check if they're empty
    const trimmedBrand = brand.trim();
    const trimmedModel = model.trim();
    const trimmedIssueDescription = issueDescription.trim();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedStreet = street.trim();
    const trimmedCity = city.trim();
    const trimmedState = state.trim();
    const trimmedPinCode = pinCode.trim();

    // Validate device details
    if (!trimmedBrand || !trimmedModel || !trimmedIssueDescription) {
      toast.error("Please fill in all device details");
      return;
    }

    // Validate customer information
    if (
      !trimmedName ||
      !trimmedPhone ||
      !trimmedStreet ||
      !trimmedCity ||
      !trimmedState ||
      !trimmedPinCode
    ) {
      toast.error("Please fill in all contact information fields");
      return;
    }

    try {
      // Use current time in nanoseconds as the preferred time
      const preferredTime = BigInt(Date.now()) * BigInt(1_000_000);

      const bookingId = await createBooking.mutateAsync({
        customer: {
          name: trimmedName,
          phone: trimmedPhone,
          address: {
            street: trimmedStreet,
            city: trimmedCity,
            state: trimmedState,
            pinCode: trimmedPinCode,
          },
        },
        device: {
          brand: trimmedBrand,
          model: trimmedModel,
          issueDescription: trimmedIssueDescription,
        },
        serviceId: BigInt(1),
        preferredTime,
      });

      toast.success("Booking created successfully!");
      navigate({
        to: "/booking-confirmation/$id",
        params: { id: bookingId.toString() },
      });
    } catch (error) {
      console.error("Booking error:", error);
      toast.error("Failed to create booking. Please try again.");
    }
  };

  return (
    <div className="container max-w-4xl py-16">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4">
          <Smartphone className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-4xl font-bold mb-2">Book a Repair</h1>
        <p className="text-lg text-muted-foreground">
          Fill in the details and we'll send a technician to your location
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Device Details</CardTitle>
            <CardDescription>
              Tell us about your device and the issue
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="brand">
                  Brand <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="brand"
                  data-ocid="booking.brand.input"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  placeholder="e.g., Samsung, Apple"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="model">
                  Model <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="model"
                  data-ocid="booking.model.input"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  placeholder="e.g., Galaxy S21, iPhone 13"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="issue">
                Issue Description <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="issue"
                data-ocid="booking.issue.textarea"
                value={issueDescription}
                onChange={(e) => setIssueDescription(e.target.value)}
                placeholder="Describe the problem with your device"
                rows={4}
                required
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
            <CardDescription>
              Where should our technician visit?
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">
                  Full Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="name"
                  data-ocid="booking.name.input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">
                  Phone Number <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="phone"
                  data-ocid="booking.phone.input"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="street">
                Street Address <span className="text-destructive">*</span>
              </Label>
              <Input
                id="street"
                data-ocid="booking.street.input"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                required
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="city">
                  City <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="city"
                  data-ocid="booking.city.input"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="state">
                  State <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="state"
                  data-ocid="booking.state.input"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pinCode">
                  PIN Code <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="pinCode"
                  data-ocid="booking.pincode.input"
                  value={pinCode}
                  onChange={(e) => setPinCode(e.target.value)}
                  required
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Button
          type="submit"
          size="lg"
          className="w-full"
          data-ocid="booking.submit_button"
          disabled={createBooking.isPending}
        >
          {createBooking.isPending ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Creating Booking...
            </>
          ) : (
            "Confirm Booking"
          )}
        </Button>
      </form>
    </div>
  );
}
