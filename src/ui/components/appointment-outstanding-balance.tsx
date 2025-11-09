import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertCircleIcon, CreditCardIcon, ShoppingBagIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface LineItem {
  id: string;
  booking_id: string;
  kind: "service" | "add_on" | "product";
  name: string;
  category?: string;
  practitioner?: string;
  duration_minutes?: number;
  unit_price: number;
  discount_amount: number;
  final_price: number;
  tax_code?: string;
  status: "unpaid" | "paid";
  quantity: number;
}

interface AppointmentOutstandingBalanceProps {
  unpaidItems?: LineItem[];
  onCheckout?: () => void;
  className?: string;
}

export default function AppointmentOutstandingBalance({
  unpaidItems = [],
  onCheckout,
  className,
}: AppointmentOutstandingBalanceProps) {
  const totalOutstanding = unpaidItems.reduce(
    (sum, item) => sum + item.final_price * item.quantity,
    0
  );

  if (unpaidItems.length === 0) {
    return (
      <div
        className={cn(
          "bg-emerald-50 rounded-lg p-4 border border-emerald-200",
          className
        )}
      >
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
          <span className="text-sm font-medium text-emerald-800">
            No Outstanding Balance
          </span>
        </div>
        <p className="text-sm text-emerald-700 mt-1">
          All services and add-ons have been paid in full.
        </p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "bg-amber-50 rounded-lg p-4 border border-amber-200",
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <AlertCircleIcon className="w-5 h-5 text-amber-600" />

            <h4 className="font-semibold text-amber-900">
              Outstanding Balance
            </h4>
          </div>

          <div className="space-y-2 mb-3">
            {unpaidItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-white rounded-md p-2 border border-amber-200"
              >
                <div className="flex items-center space-x-2">
                  <ShoppingBagIcon className="w-4 h-4 text-amber-600" />

                  <div>
                    <div className="font-medium text-amber-900 text-sm">
                      {item.name}
                    </div>
                    {item.category && (
                      <div className="text-xs text-amber-700">
                        {item.category}
                      </div>
                    )}
                  </div>
                  {item.quantity > 1 && (
                    <Badge
                      variant="outline"
                      className="text-xs bg-amber-100 border-amber-300 text-amber-800"
                    >
                      x{item.quantity}
                    </Badge>
                  )}
                </div>
                <div className="text-right">
                  <div className="font-semibold text-amber-900">
                    ${(item.final_price * item.quantity).toFixed(2)}
                  </div>
                  {item.discount_amount > 0 && (
                    <div className="text-xs text-amber-600 line-through">
                      ${(item.unit_price * item.quantity).toFixed(2)}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-amber-200">
            <span className="font-semibold text-amber-900">
              Total Outstanding:
            </span>
            <span className="text-lg font-bold text-amber-900">
              ${totalOutstanding.toFixed(2)}
            </span>
          </div>
        </div>

        <div className="ml-4">
          <Button
            onClick={onCheckout}
            className="bg-amber-600 hover:bg-amber-700 text-white"
            size="sm"
          >
            <CreditCardIcon className="w-4 h-4 mr-2" />
            Checkout
          </Button>
        </div>
      </div>
    </div>
  );
}
