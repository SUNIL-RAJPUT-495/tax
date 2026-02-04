import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Calculator, Receipt, AlertCircle, ArrowRight, Check } from "lucide-react";

const services = [
  {
    id: "itr-filing",
    title: "ITR Filing",
    description: "Hassle-free income tax return filing for salaried individuals, businesses, and professionals with expert CA assistance.",
    icon: FileText,
    color: "bg-blue-500",
    plans: [
      {
        name: "Basic",
        price: "₹499",
        description: "For salaried individuals with simple tax needs",
        features: [
          "Single Form 16 processing",
          "Basic deductions (80C, 80D)",
          "Email support",
          "E-filing with ITR-1",
          "Acknowledgment copy",
        ],
      },
      {
        name: "Standard",
        price: "₹999",
        popular: true,
        description: "For professionals and multiple income sources",
        features: [
          "Multiple Form 16 processing",
          "All deductions & exemptions",
          "Capital gains handling",
          "ITR-1, ITR-2, ITR-3",
          "Phone & email support",
          "Tax saving suggestions",
        ],
      },
      {
        name: "Premium",
        price: "₹1,999",
        description: "For businesses and complex tax situations",
        features: [
          "All Standard features",
          "Business income (ITR-3, ITR-4)",
          "Foreign income & assets",
          "Dedicated CA support",
          "Priority processing",
          "Year-round tax advice",
        ],
      },
    ],
  },
  {
    id: "tax-planning",
    title: "Tax Planning",
    description: "Strategic tax planning to maximize your savings and optimize your tax liability legally.",
    icon: Calculator,
    color: "bg-emerald-500",
    plans: [
      {
        name: "Basic",
        price: "₹999",
        description: "For individuals starting tax planning",
        features: [
          "Tax liability analysis",
          "Section 80C optimization",
          "Basic investment advice",
          "Email consultation",
          "Annual review",
        ],
      },
      {
        name: "Standard",
        price: "₹2,499",
        popular: true,
        description: "Comprehensive planning for professionals",
        features: [
          "Complete tax analysis",
          "All deduction optimization",
          "Investment portfolio review",
          "Quarterly consultations",
          "Advance tax planning",
          "HRA & LTA optimization",
        ],
      },
      {
        name: "Premium",
        price: "₹4,999",
        description: "End-to-end tax strategy for HNIs",
        features: [
          "All Standard features",
          "Wealth structuring advice",
          "Estate planning basics",
          "Monthly consultations",
          "Business tax planning",
          "Dedicated relationship manager",
        ],
      },
    ],
  },
  {
    id: "gst",
    title: "GST Services",
    description: "Complete GST solutions including registration, return filing, and compliance management.",
    icon: Receipt,
    color: "bg-violet-500",
    plans: [
      {
        name: "Basic",
        price: "₹799",
        description: "For small businesses with low turnover",
        features: [
          "GST Registration",
          "Monthly GSTR-3B filing",
          "Quarterly GSTR-1 filing",
          "Basic compliance support",
          "Email support",
        ],
      },
      {
        name: "Standard",
        price: "₹1,999",
        popular: true,
        description: "For growing businesses",
        features: [
          "All Basic features",
          "Monthly GSTR-1 filing",
          "Input tax credit optimization",
          "E-way bill assistance",
          "Phone support",
          "Compliance calendar",
        ],
      },
      {
        name: "Premium",
        price: "₹3,999",
        description: "For large businesses & exporters",
        features: [
          "All Standard features",
          "GSTR-9 annual return",
          "GST audit assistance",
          "Refund processing",
          "Dedicated GST expert",
          "Priority support",
        ],
      },
    ],
  },
  {
    id: "notice-handling",
    title: "Notice Handling",
    description: "Expert assistance for responding to income tax notices and handling assessments professionally.",
    icon: AlertCircle,
    color: "bg-amber-500",
    plans: [
      {
        name: "Basic",
        price: "₹1,999",
        description: "For simple notice responses",
        features: [
          "Notice analysis",
          "Response drafting",
          "Document preparation",
          "Email submission support",
          "Basic follow-up",
        ],
      },
      {
        name: "Standard",
        price: "₹4,999",
        popular: true,
        description: "For complex notices & scrutiny",
        features: [
          "All Basic features",
          "Detailed case analysis",
          "Multiple submissions",
          "Department correspondence",
          "Phone consultation",
          "Hearing preparation",
        ],
      },
      {
        name: "Premium",
        price: "₹9,999",
        description: "Full representation & appeals",
        features: [
          "All Standard features",
          "In-person representation",
          "Appeal preparation",
          "CIT Appeals handling",
          "Dedicated CA manager",
          "Unlimited consultations",
        ],
      },
    ],
  },
];

const ServicesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="bg-primary py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
              Our Services
            </h1>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Choose from our comprehensive range of tax and compliance services designed 
              for individuals and businesses across India.
            </p>
          </div>
        </section>

        {/* Services Sections */}
        <div className="container mx-auto px-4 py-16 space-y-24">
          {services.map((service, serviceIndex) => (
            <section key={service.id} id={service.id} className="scroll-mt-24">
              {/* Service Header */}
              <div className="flex items-center gap-4 mb-8">
                <div className={`w-14 h-14 rounded-xl ${service.color} flex items-center justify-center`}>
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                    {service.title}
                  </h2>
                  <p className="text-muted-foreground">{service.description}</p>
                </div>
              </div>

              {/* Plans Grid */}
              <div className="grid md:grid-cols-3 gap-6">
                {service.plans.map((plan, planIndex) => (
                  <Card 
                    key={plan.name}
                    className={`relative border-border hover:border-primary/30 transition-all duration-300 animate-fade-up ${
                      plan.popular ? "ring-2 ring-primary shadow-lg" : ""
                    }`}
                    style={{ animationDelay: `${planIndex * 100}ms` }}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                        Most Popular
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle className="font-display text-xl">{plan.name}</CardTitle>
                      <CardDescription>{plan.description}</CardDescription>
                      <div className="pt-4">
                        <span className="font-display text-4xl font-bold text-foreground">
                          {plan.price}
                        </span>
                        <span className="text-muted-foreground">/filing</span>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <ul className="space-y-3">
                        {plan.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2">
                            <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Button 
                        className="w-full" 
                        variant={plan.popular ? "default" : "outline"}
                        asChild
                      >
                        <Link to={`/checkout?service=${service.id}&plan=${plan.name.toLowerCase()}`}>
                          Choose {plan.name}
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ServicesPage;
