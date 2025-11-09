import { AlertCircleIcon, CreditCardIcon, UsersIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface GroupClassPaymentNoticeProps {
  isGroupClass: boolean;
  totalAmount: number;
  className?: string;
}

export default function GroupClassPaymentNotice({
  isGroupClass,
  totalAmount,
  className = "",
}: GroupClassPaymentNoticeProps) {
  if (!isGroupClass) return null;

  return (
    <Card className={`border-2 border-amber-200 bg-amber-50/30 ${className}`}>
      <CardContent className="p-4">
        <div className="flex items-center space-x-2 mb-3">
          <UsersIcon className="w-5 h-5 text-amber-600" />

          <span className="font-medium text-amber-900">
            Group Class Payment Policy
          </span>
          <Badge
            variant="outline"
            className="bg-amber-100 text-amber-800 border-amber-300"
          >
            Upfront Payment Required
          </Badge>
        </div>

        <div className="space-y-2">
          <div className="flex items-start space-x-2">
            <AlertCircleIcon className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />

            <p className="text-sm text-amber-700">
              All group classes require full payment at booking to secure your
              spot and ensure proper class capacity management.
            </p>
          </div>

          <div className="flex items-center space-x-2 mt-3 p-2 bg-amber-100/50 rounded-md">
            <CreditCardIcon className="w-4 h-4 text-amber-600" />

            <span className="text-sm font-medium text-amber-800">
              Payment Required: ${totalAmount.toFixed(2)}
            </span>
          </div>

          <p className="text-xs text-amber-600 mt-2">
            This policy helps us provide the best experience for all
            participants and ensures instructors can properly prepare for each
            class.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
