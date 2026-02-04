import { useState, useEffect } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Shield, Check, CreditCard } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const serviceData: Record<string, { title: string; plans: Record<string, { name: string; price: number; features: string[] }> }> = {
  "itr-filing": {
    title: "ITR Filing",
    plans: {
      basic: { name: "Basic", price: 499, features: ["Single Form 16", "Basic deductions", "Email support"] },
      standard: { name: "Standard", price: 999, features: ["Multiple Form 16", "All deductions", "Phone support"] },
      premium: { name: "Premium", price: 1999, features: ["All Standard features", "Business income", "Dedicated CA"] },
    },
  },
  "tax-planning": {
    title: "Tax Planning",
    plans: {
      basic: { name: "Basic", price: 999, features: ["Tax analysis", "80C optimization", "Email consultation"] },
      standard: { name: "Standard", price: 2499, features: ["Complete analysis", "All deductions", "Quarterly consults"] },
      premium: { name: "Premium", price: 4999, features: ["All Standard features", "Wealth structuring", "Monthly consults"] },
    },
  },
  gst: {
    title: "GST Services",
    plans: {
      basic: { name: "Basic", price: 799, features: ["GST Registration", "Monthly GSTR-3B", "Email support"] },
      standard: { name: "Standard", price: 1999, features: ["All Basic features", "Monthly GSTR-1", "Phone support"] },
      premium: { name: "Premium", price: 3999, features: ["All Standard features", "Annual return", "GST audit"] },
    },
  },
  "notice-handling": {
    title: "Notice Handling",
    plans: {
      basic: { name: "Basic", price: 1999, features: ["Notice analysis", "Response drafting", "Basic follow-up"] },
      standard: { name: "Standard", price: 4999, features: ["All Basic features", "Multiple submissions", "Hearing prep"] },
      premium: { name: "Premium", price: 9999, features: ["All Standard features", "Full representation", "Appeals"] },
    },
  },
};

const Checkout = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const serviceId = searchParams.get("service") || "itr-filing";
  const planId = searchParams.get("plan") || "basic";
  
  const service = serviceData[serviceId];
  const plan = service?.plans[planId];

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    pan: "",
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePayment = async () => {
    if (!formData.name || !formData.email || !formData.phone) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);

    // Simulate Razorpay payment (will be replaced with actual integration)
    setTimeout(() => {
      setIsProcessing(false);
      toast({
        title: "Payment Successful!",
        description: "Your order has been placed. Redirecting to dashboard...",
      });
      navigate("/dashboard");
    }, 2000);
  };

  if (!service || !plan) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Service Not Found</h1>
            <Button asChild>
              <Link to="/services">Browse Services</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const tax = Math.round(plan.price * 0.18);
  const total = plan.price + tax;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <Link 
            to="/services" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Services
          </Link>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Checkout Form */}
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-3xl font-bold text-foreground mb-2">Checkout</h1>
                <p className="text-muted-foreground">Complete your purchase to get started</p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="font-display text-lg">Your Information</CardTitle>
                  <CardDescription>We'll use this to process your order</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2 space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-span-2 space-y-2">
                      <Label htmlFor="pan">PAN Number (Optional)</Label>
                      <Input
                        id="pan"
                        name="pan"
                        placeholder="ABCDE1234F"
                        value={formData.pan}
                        onChange={handleChange}
                        className="uppercase"
                        maxLength={10}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Security Note */}
              <div className="flex items-center gap-3 p-4 bg-success/5 border border-success/20 rounded-lg">
                <Shield className="w-5 h-5 text-success flex-shrink-0" />
                <p className="text-sm text-muted-foreground">
                  Your payment is secured with 256-bit SSL encryption. We never store your card details.
                </p>
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle className="font-display text-lg">Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Selected Plan */}
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold text-foreground">{service.title}</h3>
                        <p className="text-sm text-muted-foreground">{plan.name} Plan</p>
                      </div>
                      <p className="font-bold text-foreground">₹{plan.price}</p>
                    </div>
                    <ul className="space-y-2">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Check className="w-4 h-4 text-success" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Separator />

                  {/* Price Breakdown */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="text-foreground">₹{plan.price}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">GST (18%)</span>
                      <span className="text-foreground">₹{tax}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-semibold">
                      <span className="text-foreground">Total</span>
                      <span className="text-foreground text-xl">₹{total}</span>
                    </div>
                  </div>

                  {/* Pay Button */}
                  <Button 
                    size="lg" 
                    className="w-full"
                    onClick={handlePayment}
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      "Processing..."
                    ) : (
                      <>
                        <CreditCard className="w-4 h-4 mr-2" />
                        Pay ₹{total}
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    By proceeding, you agree to our Terms of Service and Privacy Policy
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Checkout;
