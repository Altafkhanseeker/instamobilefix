import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useNavigate } from "@tanstack/react-router";
import type { Service } from "../backend";

interface ServiceCardProps {
  service: Service;
  iconSrc: string;
}

export default function ServiceCard({ service, iconSrc }: ServiceCardProps) {
  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate({ to: "/book", search: { serviceId: service.id.toString() } });
  };

  return (
    <Card className="hover:shadow-medium transition-shadow">
      <CardHeader className="text-center">
        <div className="mx-auto w-24 h-24 mb-4 rounded-2xl bg-primary/10 flex items-center justify-center p-4">
          <img
            src={iconSrc}
            alt={service.name}
            className="w-full h-full object-contain"
          />
        </div>
        <CardTitle className="text-xl">{service.name}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-center">
          {service.description}
        </CardDescription>
        <div className="mt-4 text-center">
          <span className="text-2xl font-bold text-primary">
            ₹{service.basePrice.toString()}
          </span>
          <span className="text-sm text-muted-foreground ml-1">onwards</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={handleBookNow} className="w-full">
          Book Now
        </Button>
      </CardFooter>
    </Card>
  );
}
