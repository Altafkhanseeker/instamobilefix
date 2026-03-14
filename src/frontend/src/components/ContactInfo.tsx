import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MapPin, Phone } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

export default function ContactInfo() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Contact Information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-start space-x-3">
          <MapPin className="h-5 w-5 text-primary mt-0.5" />
          <div>
            <p className="font-medium">Address</p>
            <p className="text-sm text-muted-foreground">
              Faridabad, Haryana, India
            </p>
          </div>
        </div>

        <div className="flex items-start space-x-3">
          <Phone className="h-5 w-5 text-primary mt-0.5" />
          <div>
            <p className="font-medium">Phone</p>
            <a
              href="tel:+918800181749"
              className="text-sm text-primary hover:underline"
            >
              +91-8800181749
            </a>
          </div>
        </div>

        <div className="flex items-start space-x-3">
          <SiWhatsapp className="h-5 w-5 text-primary mt-0.5" />
          <div>
            <p className="font-medium">WhatsApp</p>
            <a
              href="https://wa.me/918800181749"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-primary hover:underline"
            >
              +91-8800181749
            </a>
          </div>
        </div>

        <div className="flex items-start space-x-3">
          <Mail className="h-5 w-5 text-primary mt-0.5" />
          <div>
            <p className="font-medium">Email</p>
            <a
              href="mailto:instamobilefix@gmail.com"
              className="text-sm text-primary hover:underline"
            >
              instamobilefix@gmail.com
            </a>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
