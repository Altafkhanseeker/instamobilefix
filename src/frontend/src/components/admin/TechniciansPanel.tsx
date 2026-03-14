import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Phone, Users } from "lucide-react";
import type { Technician } from "../../backend";

interface TechniciansPanelProps {
  technicians: Technician[];
}

export default function TechniciansPanel({
  technicians,
}: TechniciansPanelProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          Technicians
        </CardTitle>
        <CardDescription>
          View all registered technicians and their availability
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {technicians.map((tech) => (
            <Card key={tech.id.toString()}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg">{tech.name}</CardTitle>
                  <Badge
                    variant={tech.available ? "default" : "secondary"}
                    className={tech.available ? "bg-success" : ""}
                  >
                    {tech.available ? "Available" : "Busy"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  {tech.phone}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        {technicians.length === 0 && (
          <p className="text-center text-muted-foreground py-8">
            No technicians registered yet
          </p>
        )}
      </CardContent>
    </Card>
  );
}
