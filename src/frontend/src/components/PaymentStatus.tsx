import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Clock } from "lucide-react";
import { PaymentMethod } from "../backend";
import type { PaymentDetails } from "../backend";

interface PaymentStatusProps {
  payment?: PaymentDetails;
}

export default function PaymentStatus({ payment }: PaymentStatusProps) {
  if (!payment) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-warning" />
            Payment Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Badge
            variant="outline"
            className="bg-warning/10 text-warning-foreground border-warning"
          >
            Payment Pending
          </Badge>
        </CardContent>
      </Card>
    );
  }

  const getMethodLabel = (method: PaymentMethod) => {
    switch (method) {
      case PaymentMethod.cash:
        return "Cash";
      case PaymentMethod.upi:
        return "UPI";
      case PaymentMethod.card:
        return "Card";
      default:
        return method;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-success" />
          Payment Status
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Status</span>
          <Badge className="bg-success text-success-foreground">Paid</Badge>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Amount</span>
          <span className="font-semibold">₹{payment.amount.toString()}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Method</span>
          <span className="font-medium">{getMethodLabel(payment.method)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Date</span>
          <span className="text-sm">
            {new Date(Number(payment.timestamp) / 1000000).toLocaleDateString()}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
