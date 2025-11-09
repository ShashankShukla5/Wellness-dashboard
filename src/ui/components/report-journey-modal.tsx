import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  DownloadIcon,
  XIcon,
  TrendingUpIcon,
  TrendingDownIcon,
  TargetIcon,
  CheckCircleIcon,
  AlertTriangleIcon,
} from "lucide-react";
import { ChartContainer, ChartTooltip } from "@/components/ui/chart";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  ResponsiveContainer,
} from "recharts";

interface ReportJourneyModalProps {
  isOpen: boolean;
  onClose: () => void;
  department?: string;
}

// Mock data for different departments
const departmentData = {
  spa: {
    name: "Spa Operations",
    summary: {
      headline: "Spa saw strong retail sales but a dip in treatment bookings",
      period: "January 2024",
      keyStats: [
        {
          label: "Total Revenue",
          value: "$45,680",
          change: 12.5,
          isPositive: true,
        },
        {
          label: "Treatment Bookings",
          value: "234",
          change: -8.2,
          isPositive: false,
        },
        {
          label: "Therapist Utilization",
          value: "87%",
          change: 5.3,
          isPositive: true,
        },
      ],
    },
    successes: [
      {
        title: "Retail Sales Surge",
        metric: "Product Revenue",
        value: "$12,450",
        change: 28.5,
        description:
          "Skincare products and aromatherapy oils drove exceptional sales growth.",
        action:
          "Continue promoting premium product lines and consider expanding inventory.",
        chartData: [
          { month: "Sep", value: 8200 },
          { month: "Oct", value: 9100 },
          { month: "Nov", value: 9800 },
          { month: "Dec", value: 11200 },
          { month: "Jan", value: 12450 },
        ],
      },
      {
        title: "High Therapist Satisfaction",
        metric: "Staff Utilization",
        value: "87%",
        change: 5.3,
        description:
          "Optimal therapist scheduling led to improved work-life balance and productivity.",
        action:
          "Maintain current scheduling practices and consider staff recognition programs.",
        chartData: [
          { month: "Sep", value: 78 },
          { month: "Oct", value: 82 },
          { month: "Nov", value: 84 },
          { month: "Dec", value: 85 },
          { month: "Jan", value: 87 },
        ],
      },
    ],

    improvements: [
      {
        title: "Treatment Booking Decline",
        metric: "Monthly Bookings",
        value: "234",
        change: -8.2,
        description:
          "Massage and facial bookings dropped, possibly due to seasonal patterns.",
        action:
          "Launch winter wellness packages and targeted marketing campaigns.",
        chartData: [
          { month: "Sep", value: 280 },
          { month: "Oct", value: 265 },
          { month: "Nov", value: 255 },
          { month: "Dec", value: 248 },
          { month: "Jan", value: 234 },
        ],
      },
      {
        title: "Average Session Value",
        metric: "Revenue per Visit",
        value: "$125",
        change: -3.8,
        description:
          "Clients opting for shorter treatments and fewer add-on services.",
        action: "Introduce service bundles and upselling training for staff.",
        chartData: [
          { month: "Sep", value: 135 },
          { month: "Oct", value: 132 },
          { month: "Nov", value: 128 },
          { month: "Dec", value: 127 },
          { month: "Jan", value: 125 },
        ],
      },
    ],

    priorities: [
      "Launch 'Winter Wellness' treatment packages to boost bookings",
      "Implement upselling training program for spa staff",
      "Expand premium retail product offerings based on current success",
    ],
  },
  fitness: {
    name: "Fitness Operations",
    summary: {
      headline:
        "Fitness saw record class attendance but equipment utilization needs attention",
      period: "January 2024",
      keyStats: [
        {
          label: "Class Attendance",
          value: "1,247",
          change: 18.3,
          isPositive: true,
        },
        {
          label: "Equipment Usage",
          value: "68%",
          change: -5.2,
          isPositive: false,
        },
        {
          label: "Trainer Utilization",
          value: "92%",
          change: 8.7,
          isPositive: true,
        },
      ],
    },
    successes: [
      {
        title: "Group Class Popularity",
        metric: "Class Attendance",
        value: "1,247",
        change: 18.3,
        description:
          "HIIT and yoga classes reached capacity with waiting lists forming.",
        action:
          "Add additional class slots during peak hours and consider new class formats.",
        chartData: [
          { month: "Sep", value: 980 },
          { month: "Oct", value: 1050 },
          { month: "Nov", value: 1120 },
          { month: "Dec", value: 1180 },
          { month: "Jan", value: 1247 },
        ],
      },
      {
        title: "Trainer Performance",
        metric: "Utilization Rate",
        value: "92%",
        change: 8.7,
        description:
          "Personal training sessions and group classes at optimal capacity.",
        action:
          "Maintain current trainer-to-member ratios and consider performance bonuses.",
        chartData: [
          { month: "Sep", value: 82 },
          { month: "Oct", value: 86 },
          { month: "Nov", value: 88 },
          { month: "Dec", value: 90 },
          { month: "Jan", value: 92 },
        ],
      },
    ],

    improvements: [
      {
        title: "Equipment Underutilization",
        metric: "Usage Rate",
        value: "68%",
        change: -5.2,
        description:
          "Cardio equipment seeing less use, particularly during off-peak hours.",
        action:
          "Introduce equipment-focused challenges and optimize floor layout.",
        chartData: [
          { month: "Sep", value: 75 },
          { month: "Oct", value: 73 },
          { month: "Nov", value: 71 },
          { month: "Dec", value: 69 },
          { month: "Jan", value: 68 },
        ],
      },
    ],

    priorities: [
      "Add 3 additional HIIT and yoga class slots during peak hours",
      "Launch equipment-focused fitness challenges to boost usage",
      "Optimize gym floor layout for better equipment accessibility",
    ],
  },
  events: {
    name: "Events & Programs",
    summary: {
      headline:
        "Events exceeded attendance goals but revenue per participant declined",
      period: "January 2024",
      keyStats: [
        {
          label: "Event Attendance",
          value: "456",
          change: 22.1,
          isPositive: true,
        },
        {
          label: "Revenue per Event",
          value: "$2,340",
          change: -12.3,
          isPositive: false,
        },
        {
          label: "Member Satisfaction",
          value: "4.7/5",
          change: 3.2,
          isPositive: true,
        },
      ],
    },
    successes: [
      {
        title: "Record Attendance",
        metric: "Total Participants",
        value: "456",
        change: 22.1,
        description:
          "Wellness workshops and fitness challenges attracted new participants.",
        action:
          "Scale successful event formats and explore partnership opportunities.",
        chartData: [
          { month: "Sep", value: 320 },
          { month: "Oct", value: 350 },
          { month: "Nov", value: 380 },
          { month: "Dec", value: 420 },
          { month: "Jan", value: 456 },
        ],
      },
    ],

    improvements: [
      {
        title: "Revenue Optimization",
        metric: "Revenue per Event",
        value: "$2,340",
        change: -12.3,
        description:
          "Lower-priced events dominated the calendar, reducing average revenue.",
        action:
          "Introduce premium event tiers and corporate wellness packages.",
        chartData: [
          { month: "Sep", value: 2800 },
          { month: "Oct", value: 2650 },
          { month: "Nov", value: 2500 },
          { month: "Dec", value: 2420 },
          { month: "Jan", value: 2340 },
        ],
      },
    ],

    priorities: [
      "Develop premium event packages with higher price points",
      "Partner with local businesses for corporate wellness events",
      "Create member-exclusive events to drive loyalty and revenue",
    ],
  },
  memberships: {
    name: "Membership Operations",
    summary: {
      headline:
        "Memberships achieved strong retention but new member acquisition slowed",
      period: "January 2024",
      keyStats: [
        {
          label: "Retention Rate",
          value: "94.2%",
          change: 2.8,
          isPositive: true,
        },
        { label: "New Members", value: "89", change: -15.6, isPositive: false },
        {
          label: "Upgrade Rate",
          value: "12.5%",
          change: 8.9,
          isPositive: true,
        },
      ],
    },
    successes: [
      {
        title: "Excellent Retention",
        metric: "Member Retention",
        value: "94.2%",
        change: 2.8,
        description:
          "Loyalty programs and personalized service kept members engaged.",
        action:
          "Continue current retention strategies and expand referral programs.",
        chartData: [
          { month: "Sep", value: 91.2 },
          { month: "Oct", value: 92.1 },
          { month: "Nov", value: 92.8 },
          { month: "Dec", value: 93.5 },
          { month: "Jan", value: 94.2 },
        ],
      },
    ],

    improvements: [
      {
        title: "New Member Acquisition",
        metric: "Monthly Sign-ups",
        value: "89",
        change: -15.6,
        description:
          "Seasonal decline in new memberships, typical for January.",
        action:
          "Launch spring promotion campaigns and improve digital marketing.",
        chartData: [
          { month: "Sep", value: 120 },
          { month: "Oct", value: 115 },
          { month: "Nov", value: 108 },
          { month: "Dec", value: 95 },
          { month: "Jan", value: 89 },
        ],
      },
    ],

    priorities: [
      "Launch targeted spring membership promotion campaigns",
      "Enhance digital marketing presence and social media engagement",
      "Implement member referral incentive program",
    ],
  },
  all: {
    name: "Overall Operations",
    summary: {
      headline:
        "Strong performance across departments with opportunities in member acquisition",
      period: "January 2024",
      keyStats: [
        {
          label: "Total Revenue",
          value: "$156,780",
          change: 12.5,
          isPositive: true,
        },
        {
          label: "Member Satisfaction",
          value: "4.6/5",
          change: 4.1,
          isPositive: true,
        },
        {
          label: "Facility Utilization",
          value: "78.5%",
          change: -2.3,
          isPositive: false,
        },
      ],
    },
    successes: [
      {
        title: "Revenue Growth",
        metric: "Total Revenue",
        value: "$156,780",
        change: 12.5,
        description:
          "All departments contributed to strong revenue performance.",
        action:
          "Continue current strategies while identifying expansion opportunities.",
        chartData: [
          { month: "Sep", value: 135000 },
          { month: "Oct", value: 142000 },
          { month: "Nov", value: 148000 },
          { month: "Dec", value: 152000 },
          { month: "Jan", value: 156780 },
        ],
      },
    ],

    improvements: [
      {
        title: "Facility Utilization",
        metric: "Overall Usage",
        value: "78.5%",
        change: -2.3,
        description:
          "Some areas experiencing lower usage during off-peak hours.",
        action: "Optimize scheduling and introduce off-peak incentives.",
        chartData: [
          { month: "Sep", value: 82 },
          { month: "Oct", value: 81 },
          { month: "Nov", value: 80 },
          { month: "Dec", value: 79 },
          { month: "Jan", value: 78.5 },
        ],
      },
    ],

    priorities: [
      "Implement cross-department collaboration initiatives",
      "Launch facility-wide utilization optimization program",
      "Develop integrated member experience improvements",
    ],
  },
};

const periodOptions = [
  { value: "week", label: "This Week" },
  { value: "month", label: "This Month" },
  { value: "quarter", label: "This Quarter" },
  { value: "half-year", label: "Last 6 Months" },
  { value: "year", label: "This Year" },
];

export default function ReportJourneyModal({
  isOpen,
  onClose,
  department = "all",
}: ReportJourneyModalProps) {
  const [currentScreen, setCurrentScreen] = useState(0);
  const [selectedPeriod, setSelectedPeriod] = useState("month");
  const [isGenerating, setIsGenerating] = useState(false);
  const [data, setData] = useState(
    departmentData[department as keyof typeof departmentData]
  );

  useEffect(() => {
    if (isOpen) {
      setCurrentScreen(0);
      setData(departmentData[department as keyof typeof departmentData]);
    }
  }, [isOpen, department]);

  const handlePeriodChange = (period: string) => {
    setSelectedPeriod(period);
    setIsGenerating(true);

    // Simulate data generation
    setTimeout(() => {
      setIsGenerating(false);
      setCurrentScreen(0);
    }, 1500);
  };

  const nextScreen = () => {
    if (currentScreen < 5) {
      setCurrentScreen(currentScreen + 1);
    }
  };

  const prevScreen = () => {
    if (currentScreen > 0) {
      setCurrentScreen(currentScreen - 1);
    }
  };

  const handleExportReport = () => {
    console.log("Exporting full report...");
    // Implementation for PDF export would go here
  };

  const renderScreen = () => {
    if (isGenerating) {
      return (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-6"></div>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">
            Generating Your Report Journey
          </h3>
          <p className="text-slate-600 text-center max-w-md">
            Analyzing your {data.name.toLowerCase()} performance for{" "}
            {selectedPeriod}...
          </p>
        </div>
      );
    }

    switch (currentScreen) {
      case 0:
        return (
          <div className="text-center py-8">
            <div className="w-20 h-20 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <TargetIcon className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-semibold text-slate-900 mb-4">
              {data.name} Summary
            </h2>
            <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
              {data.summary.headline}
            </p>
            <div className="bg-slate-50 rounded-xl p-6 mb-8">
              <p className="text-sm font-medium text-slate-700 mb-4">
                Period: {data.summary.period}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {data.summary.keyStats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-slate-900 mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-slate-600 mb-2">
                      {stat.label}
                    </div>
                    <div
                      className={`flex items-center justify-center text-sm font-medium ${
                        stat.isPositive ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {stat.isPositive ? (
                        <TrendingUpIcon className="w-4 h-4 mr-1" />
                      ) : (
                        <TrendingDownIcon className="w-4 h-4 mr-1" />
                      )}
                      {stat.isPositive ? "+" : ""}
                      {stat.change}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 1:
      case 2:
        const successIndex = currentScreen - 1;
        const success = data.successes[successIndex];
        if (!success) return null;

        return (
          <div className="py-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircleIcon className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-semibold text-slate-900 mb-2">
                Success Story
              </h2>
              <h3 className="text-xl font-medium text-green-600 mb-4">
                {success.title}
              </h3>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-3xl font-bold text-slate-900">
                    {success.value}
                  </div>
                  <div className="text-sm text-slate-600">{success.metric}</div>
                </div>
                <div className="flex items-center text-green-600 font-medium">
                  <TrendingUpIcon className="w-5 h-5 mr-1" />+{success.change}%
                </div>
              </div>

              <div className="h-32 mb-4">
                <ChartContainer className="aspect-[none]" config={{}}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={success.chartData}>
                      <ChartTooltip />

                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke="hsl(var(--chart-1))"
                        strokeWidth={3}
                        dot={{
                          fill: "hsl(var(--chart-1))",
                          strokeWidth: 2,
                          r: 4,
                        }}
                        radius={4}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>

              <p className="text-slate-700 mb-4">{success.description}</p>

              <div className="bg-white rounded-lg p-4">
                <h4 className="font-medium text-slate-900 mb-2">
                  Recommended Action:
                </h4>
                <p className="text-slate-700">{success.action}</p>
              </div>
            </div>
          </div>
        );

      case 3:
      case 4:
        const improvementIndex = currentScreen - 3;
        const improvement = data.improvements[improvementIndex];
        if (!improvement) return null;

        return (
          <div className="py-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangleIcon className="w-8 h-8 text-amber-600" />
              </div>
              <h2 className="text-2xl font-semibold text-slate-900 mb-2">
                Improvement Opportunity
              </h2>
              <h3 className="text-xl font-medium text-amber-600 mb-4">
                {improvement.title}
              </h3>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-3xl font-bold text-slate-900">
                    {improvement.value}
                  </div>
                  <div className="text-sm text-slate-600">
                    {improvement.metric}
                  </div>
                </div>
                <div className="flex items-center text-red-600 font-medium">
                  <TrendingDownIcon className="w-5 h-5 mr-1" />
                  {improvement.change}%
                </div>
              </div>

              <div className="h-32 mb-4">
                <ChartContainer className="aspect-[none]" config={{}}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={improvement.chartData}>
                      <ChartTooltip />

                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke="hsl(var(--chart-2))"
                        strokeWidth={3}
                        dot={{
                          fill: "hsl(var(--chart-2))",
                          strokeWidth: 2,
                          r: 4,
                        }}
                        radius={4}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>

              <p className="text-slate-700 mb-4">{improvement.description}</p>

              <div className="bg-white rounded-lg p-4">
                <h4 className="font-medium text-slate-900 mb-2">
                  Action to Improve:
                </h4>
                <p className="text-slate-700">{improvement.action}</p>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="text-center py-8">
            <div className="w-20 h-20 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <TargetIcon className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-semibold text-slate-900 mb-4">
              Your Priorities for Next Period
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Focus on these key areas to maximize your department's success
            </p>

            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 mb-8">
              <div className="space-y-4">
                {data.priorities.map((priority, index) => (
                  <div key={index} className="flex items-start text-left">
                    <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-4 mt-0.5">
                      {index + 1}
                    </div>
                    <p className="text-slate-700 font-medium">{priority}</p>
                  </div>
                ))}
              </div>
            </div>

            <Button
              onClick={handleExportReport}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl font-semibold"
            >
              <DownloadIcon className="w-5 h-5 mr-2" />
              Export Full Report
            </Button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="border-b pb-4">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-semibold">
              Report Journey - {data.name}
            </DialogTitle>
            <div className="flex items-center space-x-4">
              <Select value={selectedPeriod} onValueChange={handlePeriodChange}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {periodOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </DialogHeader>

        <div className="min-h-[500px]">{renderScreen()}</div>

        {!isGenerating && (
          <div className="flex items-center justify-between border-t pt-4">
            <div className="flex space-x-2">
              {[0, 1, 2, 3, 4, 5].map((screen) => (
                <div
                  key={screen}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    screen === currentScreen
                      ? "bg-indigo-600"
                      : screen < currentScreen
                        ? "bg-indigo-300"
                        : "bg-slate-200"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                onClick={prevScreen}
                disabled={currentScreen === 0}
                className="flex items-center"
              >
                <ChevronLeftIcon className="w-4 h-4 mr-1" />
                Back
              </Button>
              <Button
                onClick={nextScreen}
                disabled={currentScreen === 5}
                className="flex items-center bg-indigo-600 hover:bg-indigo-700"
              >
                Next
                <ChevronRightIcon className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
