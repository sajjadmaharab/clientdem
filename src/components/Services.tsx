import { Card } from "@/components/ui/card";
import {
  Drill,
  Sparkles,
  Shield,
  Smile,
  Star,
  Crown,
  Activity,
  Baby,
} from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Drill,
      title: "Dental Implants",
      description: "World-class implant solutions for missing teeth with Zurich-certified expertise",
    },
    {
      icon: Shield,
      title: "Root Canal Treatment",
      description: "Painless and efficient treatment to save your natural teeth",
    },
    {
      icon: Sparkles,
      title: "Cosmetic Dentistry",
      description: "Transform your smile with advanced cosmetic procedures",
    },
    {
      icon: Star,
      title: "Teeth Whitening",
      description: "Professional whitening for a brighter, more confident smile",
    },
    {
      icon: Smile,
      title: "Scaling & Polishing",
      description: "Deep cleaning to maintain healthy gums and fresh breath",
    },
    {
      icon: Crown,
      title: "Crowns & Bridges",
      description: "Restore damaged teeth with durable, natural-looking prosthetics",
    },
    {
      icon: Activity,
      title: "Orthodontic Treatment",
      description: "Braces and aligners for perfectly straight teeth",
    },
    {
      icon: Baby,
      title: "Pediatric Dentistry",
      description: "Gentle, specialized care for your children's dental health",
    },
  ];

  return (
    <section id="services" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We use advanced sterilization and modern dental technology to ensure your comfort and safety
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="p-6 bg-background shadow-medium hover:shadow-large transition-smooth hover:-translate-y-1"
              >
                <div className="bg-secondary w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-foreground">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {service.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
