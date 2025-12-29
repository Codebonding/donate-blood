import { Link } from "react-router-dom";
import { Droplet, Building2, Heart, Users, Clock, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Logo from "@/components/Logo";
import heroImage from "@/assets/hero-blood-donation.jpg";

const features = [
  {
    icon: Heart,
    title: "Save Lives",
    description: "Your blood donation can save up to 3 lives. Be a hero today.",
  },
  {
    icon: Users,
    title: "Connect Instantly",
    description: "Find blood donors or request blood from nearby hospitals quickly.",
  },
  {
    icon: Clock,
    title: "Quick Response",
    description: "Emergency blood requests are prioritized for immediate response.",
  },
  {
    icon: Shield,
    title: "Safe & Secure",
    description: "Your data is protected with industry-standard security measures.",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Logo size="md" />
          <div className="flex items-center gap-4">
            <Link to="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link to="/register/donor">
              <Button>Register</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Blood donation"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/70" />
        </div>

        <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-primary">Donate Blood,</span>
              <br />
              Save Lives
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              LIFE DROP connects blood donors with hospitals in need. Join thousands
              of heroes who save lives every day through blood donation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/register/donor">
                <Button size="lg" className="w-full sm:w-auto gap-2">
                  <Droplet size={20} />
                  Become a Donor
                </Button>
              </Link>
              <Link to="/register/hospital">
                <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2">
                  <Building2 size={20} />
                  Register Hospital
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl md:text-5xl font-bold">10K+</p>
              <p className="text-sm md:text-base opacity-90 mt-1">Registered Donors</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold">500+</p>
              <p className="text-sm md:text-base opacity-90 mt-1">Partner Hospitals</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold">25K+</p>
              <p className="text-sm md:text-base opacity-90 mt-1">Lives Saved</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold">50+</p>
              <p className="text-sm md:text-base opacity-90 mt-1">Cities Covered</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose LIFE DROP?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We make blood donation simple, fast, and accessible for everyone.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="text-primary" size={28} />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <Card className="bg-accent border-0 overflow-hidden">
            <CardContent className="p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                  Ready to Make a Difference?
                </h2>
                <p className="text-muted-foreground max-w-md">
                  Join our community of life-savers. Register today and help save lives
                  in your community.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/register/donor">
                  <Button size="lg" className="w-full sm:w-auto">
                    Register as Donor
                  </Button>
                </Link>
                <Link to="/login">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    Sign In
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <Logo size="sm" />
            <p className="text-sm text-muted-foreground text-center">
              © 2024 LIFE DROP. All rights reserved. Donate blood, save lives.
            </p>
            <div className="flex gap-6">
              <Link to="/login" className="text-sm text-muted-foreground hover:text-foreground">
                Privacy Policy
              </Link>
              <Link to="/login" className="text-sm text-muted-foreground hover:text-foreground">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
