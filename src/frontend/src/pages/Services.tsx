import { Loader2 } from "lucide-react";
import ServiceCard from "../components/ServiceCard";
import { useGetAllServices } from "../hooks/useQueries";

const serviceIcons: Record<string, string> = {
  "1": "/assets/generated/icon-screen.dim_128x128.png",
  "2": "/assets/generated/icon-battery.dim_128x128.png",
  "3": "/assets/generated/icon-charging.dim_128x128.png",
  "4": "/assets/generated/icon-water.dim_128x128.png",
  "5": "/assets/generated/icon-software.dim_128x128.png",
  "6": "/assets/generated/icon-speaker.dim_128x128.png",
  "7": "/assets/generated/icon-accessories.dim_128x128.png",
};

export default function Services() {
  const { data: services, isLoading } = useGetAllServices();

  if (isLoading) {
    return (
      <div className="container py-16 flex justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const repairServices = services?.filter((s) => Number(s.id) <= 6) || [];
  const accessoryServices = services?.filter((s) => Number(s.id) === 7) || [];

  return (
    <div className="container py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Professional mobile repair services at your doorstep with transparent
          pricing
        </p>
      </div>

      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8">Repair Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {repairServices.map((service) => (
            <ServiceCard
              key={service.id.toString()}
              service={service}
              iconSrc={
                serviceIcons[service.id.toString()] ||
                "/assets/generated/icon-screen.dim_128x128.png"
              }
            />
          ))}
        </div>
      </section>

      {accessoryServices.length > 0 && (
        <section>
          <h2 className="text-3xl font-bold mb-8">Mobile Accessories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {accessoryServices.map((service) => (
              <ServiceCard
                key={service.id.toString()}
                service={service}
                iconSrc={
                  serviceIcons[service.id.toString()] ||
                  "/assets/generated/icon-accessories.dim_128x128.png"
                }
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
