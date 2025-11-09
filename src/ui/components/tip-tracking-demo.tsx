import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import TipOnlyModal from "@/ui/components/tip-only-modal";
import {
  todayTipTransactions,
  practitionerTipSummaries,
  addTipTransaction,
  getTotalTipsToday,
} from "@/ui/data/tip-tracking-data";
import { HeartIcon, DollarSignIcon, TrendingUpIcon } from "lucide-react";

export default function TipTrackingDemo() {
  const [showTipModal, setShowTipModal] = useState(false);
  const [transactions, setTransactions] = useState(todayTipTransactions);
  const [summaries, setSummaries] = useState(practitionerTipSummaries);

  // Mock paid service for demo
  const mockPaidService = [
    {
      id: "service_demo",
      booking_id: "apt_demo",
      kind: "service" as const,
      name: "Swedish Massage",
      category: "Spa",
      practitioner: "Sarah Martinez",
      duration_minutes: 60,
      unit_price: 95,
      final_price: 95,
      status: "paid" as const,
      quantity: 1,
      is_tip_eligible: true,
    },
  ];

  const mockMember = {
    id: "mem_demo",
    name: "Demo Customer",
    email: "demo@example.com",
    phone: "(555) 123-4567",
    creditBalance: 50,
    savedCards: [
      {
        id: "card_demo",
        last4: "4242",
        brand: "Visa",
        exp_month: 12,
        exp_year: 2025,
      },
    ],
  };

  const handleTipComplete = (tipDetails: any) => {
    // Add the tip transaction
    const newTip = addTipTransaction({
      practitioner_name: tipDetails.tipPractitioner,
      booking_id: "apt_demo",
      member_id: mockMember.id,
      member_name: mockMember.name,
      service_name: "Swedish Massage",
      tip_amount: tipDetails.tipAmount,
      payment_method: tipDetails.paymentMethod,
      payment_details: tipDetails.paymentDetails,
      receipt_sent: tipDetails.receiptOptions,
    });

    // Update local state
    setTransactions([...transactions, newTip]);

    // Update summaries (in real app this would be handled by the data layer)
    setSummaries(practitionerTipSummaries);

    setShowTipModal(false);

    // Show success message
    alert(
      `Tip of $${tipDetails.tipAmount.toFixed(2)} successfully added for ${tipDetails.tipPractitioner}!`
    );
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Tip Tracking System Demo
          </h1>
          <p className="text-slate-600 mt-1">
            Complete tip management for already-paid services with practitioner
            tracking
          </p>
        </div>
        <Button
          onClick={() => setShowTipModal(true)}
          className="bg-indigo-600 hover:bg-indigo-700"
        >
          <HeartIcon className="w-4 h-4 mr-2" />
          Add Tip Demo
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Tips Today
            </CardTitle>
            <DollarSignIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${getTotalTipsToday().toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground">
              From {transactions.length} transactions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Practitioners
            </CardTitle>
            <TrendingUpIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summaries.length}</div>
            <p className="text-xs text-muted-foreground">
              Receiving tips today
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Tip</CardTitle>
            <HeartIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              $
              {transactions.length > 0
                ? (getTotalTipsToday() / transactions.length).toFixed(2)
                : "0.00"}
            </div>
            <p className="text-xs text-muted-foreground">Per transaction</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Tip Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {transactions.map((tip) => (
              <div
                key={tip.id}
                className="flex items-center justify-between p-3 border rounded-lg"
              >
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium">{tip.practitioner_name}</span>
                    <Badge variant="outline" className="text-xs">
                      {tip.service_name}
                    </Badge>
                    <Badge
                      variant={
                        tip.status === "processed" ? "default" : "secondary"
                      }
                      className="text-xs"
                    >
                      {tip.status}
                    </Badge>
                  </div>
                  <div className="text-sm text-slate-600">
                    {tip.member_name} • {tip.payment_method} •{" "}
                    {new Date(tip.created_at).toLocaleTimeString()}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-lg text-green-600">
                    ${tip.tip_amount.toFixed(2)}
                  </div>
                </div>
              </div>
            ))}

            {transactions.length === 0 && (
              <div className="text-center py-8 text-slate-500">
                <HeartIcon className="w-12 h-12 mx-auto mb-4 text-slate-300" />

                <p className="text-sm">No tip transactions yet</p>
                <p className="text-xs text-slate-400 mt-1">
                  Click "Add Tip Demo" to see how it works
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Practitioner Summaries */}
      <Card>
        <CardHeader>
          <CardTitle>Practitioner Tip Summaries</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {summaries.map((summary) => (
              <div
                key={summary.practitioner_id}
                className="p-4 border rounded-lg"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium">
                      {summary.practitioner_name}
                    </span>
                    <Badge variant="outline" className="text-xs">
                      {summary.department}
                    </Badge>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">
                      ${summary.today_tips.toFixed(2)} today
                    </div>
                    <div className="text-sm text-slate-600">
                      Avg: ${summary.average_tip.toFixed(2)}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-slate-600">Week:</span> $
                    {summary.week_tips.toFixed(2)}
                    <span className="text-slate-500 ml-1">
                      ({summary.tip_count_week})
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-600">Month:</span> $
                    {summary.month_tips.toFixed(2)}
                    <span className="text-slate-500 ml-1">
                      ({summary.tip_count_month})
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-600">Total:</span> $
                    {summary.total_tips.toFixed(2)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Demo Scenario */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-blue-900">Demo Scenario</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="p-3 bg-white rounded-lg border">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Swedish Massage</div>
                  <div className="text-sm text-slate-600">
                    Sarah Martinez • 60 min • Paid: $95.00
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-800">Paid</Badge>
              </div>
            </div>
            <p className="text-sm text-blue-800">
              This represents a completed, paid service where the customer wants
              to add a tip. The tip-only modal allows processing tips separately
              from the main service payment, with full payment method support
              and practitioner tracking.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Tip Only Modal */}
      <TipOnlyModal
        isOpen={showTipModal}
        onClose={() => setShowTipModal(false)}
        bookingId="apt_demo"
        paidItems={mockPaidService}
        member={mockMember}
        onTipComplete={handleTipComplete}
        title="Add Tip - Demo"
      />
    </div>
  );
}
