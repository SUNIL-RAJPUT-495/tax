import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Calculator, Receipt, AlertCircle, ArrowRight } from "lucide-react";

const services = [
  {
    id: "itr-filing",
    title: "ITR Filing",
    description: "Hassle-free income tax return filing for salaried, business, and professionals with expert CA assistance.",
    icon: FileText,
    features: ["Salaried ITR", "Business ITR", "Capital Gains", "Foreign Income"],
    color: "bg-blue-500",
    startingPrice: "₹499",
  },
  {
    id: "tax-planning",
    title: "Tax Planning",
    description: "Strategic tax planning to maximize your savings and optimize your tax liability legally.",
    icon: Calculator,
    features: ["Section 80C/80D", "Investment Planning", "Tax Optimization", "Advance Tax"],
    color: "bg-emerald-500",
    startingPrice: "₹999",
  },
  {
    id: "gst",
    title: "GST Services",
    description: "Complete GST solutions including registration, return filing, and compliance management.",
    icon: Receipt,
    features: ["GST Registration", "Return Filing", "Invoice Generation", "Compliance"],
    color: "bg-violet-500",
    startingPrice: "₹799",
  },
  {
    id: "notice-handling",
    title: "Notice Handling",
    description: "Expert assistance for responding to income tax notices and handling assessments professionally.",
    icon: AlertCircle,
    features: ["Notice Response", "Assessment Help", "Appeal Filing", "Representation"],
    color: "bg-amber-500",
    startingPrice: "₹1,999",
  },
];

const Services = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Services</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Complete Tax & Compliance Solutions
          </h2>
          <p className="text-muted-foreground text-lg">
            From individual tax filing to complex business compliance, we provide 
            end-to-end solutions tailored to your needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card 
              key={service.id}
              className="group relative overflow-hidden border-border hover:border-primary/30 transition-all duration-300 hover:shadow-card-hover animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader className="pb-4">
                <div className={`w-12 h-12 rounded-xl ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="font-display text-xl text-foreground group-hover:text-primary transition-colors">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="pt-4 border-t border-border">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs text-muted-foreground">Starting at</span>
                      <p className="font-display font-bold text-foreground">{service.startingPrice}</p>
                    </div>
                    <Button variant="ghost" size="sm" asChild className="group/btn">
                      <Link to={`/services/${service.id}`}>
                        View Plans
                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button size="lg" asChild>
            <Link to="/services">
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
