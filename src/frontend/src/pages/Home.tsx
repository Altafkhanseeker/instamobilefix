import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock, MapPin, Shield, Wrench } from "lucide-react";
import ContactInfo from "../components/ContactInfo";

export default function Home() {
  return (
    <div>
      <section className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Fast & Reliable
                <span className="block text-primary">Mobile Repair</span>
                at Your Doorstep
              </h1>
              <p className="text-lg text-muted-foreground">
                Professional technicians come to you. Get your smartphone
                repaired on-site with transparent pricing and quality service.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/book">
                  <Button size="lg" className="font-semibold">
                    Book Repair Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/services">
                  <Button size="lg" variant="outline" className="font-semibold">
                    View Services
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="/assets/generated/hero-banner.dim_1200x600.png"
                alt="Mobile repair service"
                className="rounded-2xl shadow-medium w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why Choose InstaMobileFix?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We make mobile repair convenient, affordable, and transparent
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader>
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Doorstep Service</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Our technicians come to your location for on-site repairs
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Quick Turnaround</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Most repairs completed on-site within hours
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Wrench className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Expert Technicians</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Trained professionals with years of experience
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Transparent Pricing</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                No hidden charges, pay only after service completion
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="bg-muted/30 py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground">
              Simple steps to get your phone repaired
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              {
                step: "1",
                title: "Book Online",
                desc: "Select service and preferred time slot",
              },
              {
                step: "2",
                title: "Technician Assigned",
                desc: "We assign a trained technician to you",
              },
              {
                step: "3",
                title: "On-Site Repair",
                desc: "Technician visits and repairs your device",
              },
              {
                step: "4",
                title: "Pay After Service",
                desc: "Payment collected after completion",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get in Touch
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Have questions? Contact us via phone, WhatsApp, or email. We're
              here to help!
            </p>
            <p className="text-muted-foreground mb-4">
              <strong>Service Area:</strong> Currently serving Faridabad and
              nearby areas in Haryana
            </p>
          </div>
          <ContactInfo />
        </div>
      </section>
    </div>
  );
}
