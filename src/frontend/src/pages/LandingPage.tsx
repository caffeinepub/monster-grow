import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle,
  Shield,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { Layout } from "../components/Layout";
import {
  STATIC_SERVICES,
  formatPrice,
  getServiceIcon,
} from "../hooks/useServices";

const FEATURES = [
  {
    icon: Zap,
    title: "Instant Delivery",
    desc: "Orders start processing within minutes of placement.",
  },
  {
    icon: Shield,
    title: "Safe & Secure",
    desc: "100% safe methods that comply with Instagram guidelines.",
  },
  {
    icon: TrendingUp,
    title: "Real Growth",
    desc: "Genuine engagement that helps your profile rank higher.",
  },
  {
    icon: Users,
    title: "24/7 Support",
    desc: "Our team is always ready to help with your orders.",
  },
];

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    handle: "@priya_creates",
    text: "Got 500 followers in less than 2 hours! The quality is amazing and my engagement rate shot up significantly.",
    stars: 5,
  },
  {
    name: "Arjun Mehta",
    handle: "@arjun_fitness",
    text: "Best value for money. ₹4.50 for 100 followers is unbeatable. My page finally looks credible.",
    stars: 5,
  },
  {
    name: "Sneha Patel",
    handle: "@sneha_fashion",
    text: "Ordered likes for my product launch post. Reached explore page within hours. Highly recommend!",
    stars: 5,
  },
];

export function LandingPage() {
  return (
    <Layout>
      {/* Hero */}
      <section
        className="relative overflow-hidden bg-background py-20 md:py-28"
        data-ocid="hero-section"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/5 pointer-events-none" />
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <Badge className="bg-accent/15 text-accent border-accent/30 font-semibold px-3 py-1">
              🚀 India's #1 Instagram Growth Platform
            </Badge>
            <h1 className="font-display font-black text-4xl md:text-5xl lg:text-6xl leading-tight text-foreground">
              Grow Your <span className="text-primary">Instagram</span>{" "}
              <span className="text-accent">10x Faster</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-xl">
              Get real followers, likes, and comments starting at just ₹0.25 for
              100. Minimum order ₹10. Fast delivery, genuine engagement.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                size="lg"
                className="btn-primary gap-2 text-base font-bold"
                asChild
                data-ocid="hero-cta-signup"
              >
                <Link to="/signup">
                  Start Growing <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                data-ocid="hero-cta-services"
              >
                <Link to="/services">View Services</Link>
              </Button>
            </div>
            <div className="flex items-center gap-6 pt-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-accent" />
                Minimum 100 units
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-accent" />
                Min wallet ₹10
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-accent" />
                UPI payment
              </div>
            </div>
          </div>
          <div
            className="relative rounded-2xl overflow-hidden shadow-elevated border border-border/50"
            data-ocid="hero-image"
          >
            <img
              src="/assets/generated/hero-monster-grow.dim_1200x600.png"
              alt="Monster Grow — Instagram Growth Platform"
              className="w-full h-auto object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent pointer-events-none" />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section
        className="bg-muted/30 py-20 border-y border-border"
        data-ocid="pricing-section"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 space-y-3">
            <Badge className="bg-primary/15 text-primary border-primary/30">
              Simple Pricing
            </Badge>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground">
              Affordable Growth for Everyone
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Transparent pricing with no hidden fees. Pay only for what you
              need.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {STATIC_SERVICES.map((service) => (
              <Card
                key={service.id.toString()}
                className="card-elevated relative overflow-hidden hover:border-primary/40 transition-smooth group"
                data-ocid={`pricing-card-${service.serviceType}`}
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent" />
                <CardContent className="p-6 space-y-4">
                  <div className="text-4xl">
                    {getServiceIcon(service.serviceType)}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-foreground">
                      {service.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {service.description}
                    </p>
                  </div>
                  <div className="py-3 border-t border-border">
                    <div className="text-accent-highlight text-2xl">
                      {formatPrice(service.pricePerHundred)}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      per 100 units
                    </p>
                  </div>
                  <div className="text-xs text-muted-foreground bg-muted/50 rounded-md px-3 py-2">
                    Minimum order: {service.minQty.toString()} units
                  </div>
                  <Button
                    className="w-full btn-primary"
                    asChild
                    data-ocid={`order-btn-${service.serviceType}`}
                  >
                    <Link to="/signup">Order Now</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-background py-20" data-ocid="features-section">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 space-y-3">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground">
              Why Choose MonsterGrow?
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="card-elevated p-6 space-y-3 hover:border-primary/30 transition-smooth"
                data-ocid={`feature-${title.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground">
                  {title}
                </h3>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        className="bg-muted/30 py-20 border-y border-border"
        data-ocid="testimonials-section"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 space-y-3">
            <Badge className="bg-accent/15 text-accent border-accent/30">
              Trusted by thousands
            </Badge>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground">
              Real Results, Real People
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {TESTIMONIALS.map((t) => (
              <Card
                key={t.handle}
                className="card-elevated"
                data-ocid={`testimonial-${t.handle}`}
              >
                <CardContent className="p-6 space-y-4">
                  <div className="flex gap-0.5">
                    {["s1", "s2", "s3", "s4", "s5"]
                      .slice(0, t.stars)
                      .map((k) => (
                        <Star
                          key={k}
                          className="w-4 h-4 fill-accent text-accent"
                        />
                      ))}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    &quot;{t.text}&quot;
                  </p>
                  <div className="pt-2 border-t border-border">
                    <p className="font-semibold text-foreground text-sm">
                      {t.name}
                    </p>
                    <p className="text-xs text-primary">{t.handle}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-background py-20" data-ocid="cta-section">
        <div className="container mx-auto px-4 text-center space-y-6 max-w-2xl">
          <h2 className="font-display font-black text-3xl md:text-4xl text-foreground">
            Ready to <span className="text-accent">Monster Grow</span>?
          </h2>
          <p className="text-muted-foreground text-lg">
            Join thousands of creators growing their Instagram presence. Sign up
            free and add funds instantly via UPI.
          </p>
          <Button
            size="lg"
            className="btn-accent gap-2 text-base font-bold"
            asChild
            data-ocid="cta-final-signup"
          >
            <Link to="/signup">
              Create Free Account <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
