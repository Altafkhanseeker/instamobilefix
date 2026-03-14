import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MapPin } from "lucide-react";
import ContactInfo from "../components/ContactInfo";

export default function Contact() {
  return (
    <div className="container max-w-4xl py-16">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4">
          <MapPin className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-4xl font-bold mb-2">Contact Us</h1>
        <p className="text-lg text-muted-foreground">
          Get in touch for fast and reliable mobile repair services
        </p>
      </div>

      <div className="mb-8">
        <img
          src="/assets/generated/hero-banner.dim_1200x600.png"
          alt="InstaMobileFix service"
          className="rounded-2xl shadow-medium w-full"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <ContactInfo />

        <Card>
          <CardHeader>
            <CardTitle>Service Area</CardTitle>
            <CardDescription>Where we operate</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Currently Serving</h3>
              <p className="text-sm text-muted-foreground">
                Faridabad and nearby areas in Haryana, India
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Service Hours</h3>
              <p className="text-sm text-muted-foreground">
                Monday - Sunday: 9:00 AM - 8:00 PM
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Response Time</h3>
              <p className="text-sm text-muted-foreground">
                We typically respond within 2-4 hours of booking
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
