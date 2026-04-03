import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Crown, Check, ArrowLeft, Sparkles } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface PricingPageProps {
  onBack: () => void;
  onNavigate: (page: string) => void;
  isLoggedIn: boolean;
}

export function PricingPage({ onBack, onNavigate, isLoggedIn }: PricingPageProps) {
  const packages = [
    {
      id: "basic",
      name: "Basic Care Package",
      type: "Basic",
      price: "₹9,999/year",
      monthlyPrice: "₹833/month",
      description: "Essential wellness services for everyday care",
      color: "from-[#95A5A6] to-[#7F8C8D]",
      icon: Check,
      benefits: [
        "5 Home Care Service Credits/month",
        "Basic Health Monitoring",
        "Email Support",
        "Monthly Health Newsletter",
        "Access to Community Events",
        "Standard Booking Priority",
      ],
      popular: false,
    },
    {
      id: "premium",
      name: "Premium Wellness Package",
      type: "Premium",
      price: "₹24,999/year",
      monthlyPrice: "₹2,083/month",
      description: "Comprehensive wellness care with priority support",
      color: "from-[#FFC300] to-[#F39C12]",
      icon: Crown,
      benefits: [
        "Unlimited Home Care Services",
        "24/7 Emergency Support",
        "Priority Booking",
        "Free Health Checkups (Quarterly)",
        "Personalized Meal Plans",
        "Fitness & Wellness Sessions",
        "Dedicated Care Coordinator",
        "Family Portal Access",
      ],
      popular: true,
    },
    {
      id: "platinum",
      name: "Platinum Elite Package",
      type: "Platinum",
      price: "₹49,999/year",
      monthlyPrice: "₹4,166/month",
      description: "Premium care with exclusive concierge services",
      color: "from-[#2C3E50] to-[#34495E]",
      icon: Sparkles,
      benefits: [
        "Everything in Premium Package",
        "Personal Care Concierge",
        "VIP Emergency Response",
        "Monthly Doctor Home Visits",
        "Advanced Health Monitoring Devices",
        "Luxury Spa & Wellness Services",
        "Exclusive Event Access",
        "Annual Wellness Retreat",
        "Multi-City Service Coverage",
      ],
      popular: false,
    },
  ];

  const handleSubscribe = (packageId: string, packageName: string) => {
    if (!isLoggedIn) {
      toast.info("Please book a consultation first to subscribe", {
        duration: 3000,
        closeButton: true,
      });
      onNavigate("register");
      return;
    }

    toast.success(`Subscription to ${packageName} initiated!`, {
      description: "You will be redirected to the payment page",
      duration: 3000,
      closeButton: true,
    });
    // In production, navigate to payment page
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#ECF0F1] to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2C3E50] to-[#2ECC71] text-white py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <Button
            variant="ghost"
            className="mb-6 text-white hover:text-white hover:bg-white/10"
            onClick={onBack}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div className="text-center">
            <h1 className="mb-4">Subscription Packages</h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Choose the perfect wellness package for your loved ones. All packages include access to our premium services and verified care professionals.
            </p>
          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 -mt-16 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packages.map((pkg) => {
            const Icon = pkg.icon;
            return (
              <Card
                key={pkg.id}
                className={`relative overflow-hidden ${
                  pkg.popular
                    ? "border-4 border-[#F39C12] shadow-2xl scale-105"
                    : "border shadow-lg"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 right-0 bg-[#F39C12] text-white px-4 py-1 text-sm font-semibold">
                    Most Popular
                  </div>
                )}

                <CardHeader className={`bg-gradient-to-r ${pkg.color} text-white pt-8`}>
                  <div className="flex items-center justify-center mb-2">
                    <Icon className="w-8 h-8" />
                  </div>
                  <CardTitle className="text-center text-white text-xl">
                    {pkg.name}
                  </CardTitle>
                  <CardDescription className="text-center text-white/90 text-sm mt-2">
                    {pkg.description}
                  </CardDescription>
                  <div className="text-center mt-4">
                    <div className="text-3xl font-bold">{pkg.price}</div>
                    <div className="text-sm text-white/80 mt-1">
                      or {pkg.monthlyPrice} billed annually
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="pt-6 pb-6">
                  <ul className="space-y-3 mb-6">
                    {pkg.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-[#2ECC71] flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-[#34495E]">{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    className={`w-full ${
                      pkg.popular
                        ? "bg-[#F39C12] hover:bg-[#F39C12]/90"
                        : "bg-[#2C3E50] hover:bg-[#2C3E50]/90"
                    }`}
                    onClick={() => handleSubscribe(pkg.id, pkg.name)}
                  >
                    {isLoggedIn ? "Subscribe Now" : "Login to Subscribe"}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Additional Information */}
        <Card className="mt-12 bg-white">
          <CardHeader>
            <CardTitle>Package Features Comparison</CardTitle>
            <CardDescription>
              All packages include access to our verified professionals and quality service guarantee
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-[#2C3E50] mb-3 flex items-center gap-2">
                  <Check className="w-5 h-5 text-[#2ECC71]" />
                  Included in All Packages
                </h3>
                <ul className="space-y-2 text-sm text-[#34495E]">
                  <li className="flex items-start gap-2">
                    <span className="text-[#F39C12]">•</span>
                    <span>Access to all 6 service modules (CareNest, NutriScan, MealAura, RejuvaFit, BlissTouch, SilverCircle)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#F39C12]">•</span>
                    <span>Verified and background-checked professionals</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#F39C12]">•</span>
                    <span>Service quality guarantee</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#F39C12]">•</span>
                    <span>Flexible rescheduling options</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#F39C12]">•</span>
                    <span>Digital health records and reports</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-[#2C3E50] mb-3 flex items-center gap-2">
                  <Check className="w-5 h-5 text-[#2ECC71]" />
                  Why Subscribe?
                </h3>
                <ul className="space-y-2 text-sm text-[#34495E]">
                  <li className="flex items-start gap-2">
                    <span className="text-[#2ECC71]">✓</span>
                    <span>Save up to 40% compared to pay-per-service pricing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#2ECC71]">✓</span>
                    <span>Priority booking and faster response times</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#2ECC71]">✓</span>
                    <span>Dedicated care coordinator for personalized support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#2ECC71]">✓</span>
                    <span>No booking fees or hidden charges</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#2ECC71]">✓</span>
                    <span>Cancel or upgrade anytime with pro-rated pricing</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* FAQ Section */}
        <Card className="mt-6 bg-white">
          <CardHeader>
            <CardTitle>Frequently Asked Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-[#2C3E50] mb-2">Can I upgrade or downgrade my package?</h4>
                <p className="text-sm text-[#34495E]">
                  Yes, you can upgrade or downgrade your subscription at any time. The price difference will be pro-rated based on your remaining subscription period.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-[#2C3E50] mb-2">What happens if I cancel my subscription?</h4>
                <p className="text-sm text-[#34495E]">
                  You can cancel anytime. Your subscription remains active until the end of your billing period, and you'll have access to all benefits until then.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-[#2C3E50] mb-2">Do unused credits roll over?</h4>
                <p className="text-sm text-[#34495E]">
                  For the Basic package, unused credits expire at the end of each month. Premium and Platinum packages offer unlimited services with no credit system.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-[#2C3E50] mb-2">Is there a trial period?</h4>
                <p className="text-sm text-[#34495E]">
                  Yes! All new subscribers get a 30-day money-back guarantee. If you're not satisfied within the first 30 days, we'll refund your full subscription amount.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}