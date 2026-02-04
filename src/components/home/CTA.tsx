import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-20 bg-primary relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground">
            Ready to Simplify Your Tax Filing?
          </h2>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Join 10,000+ satisfied customers who trust TaxEase for their tax and compliance needs. 
            Get started today with a free consultation.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button size="xl" variant="secondary" asChild className="group">
              <Link to="/signup">
                Start Free Consultation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button size="xl" variant="heroOutline" asChild>
              <a href="tel:+919876543210">
                <Phone className="w-5 h-5" />
                Call Us Now
              </a>
            </Button>
          </div>
          <p className="text-primary-foreground/60 text-sm">
            No credit card required • Free expert consultation • Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTA;
