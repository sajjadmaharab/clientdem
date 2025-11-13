import { Button } from "@/components/ui/button";
import { MapPin, Phone, MessageCircle } from "lucide-react";
import heroImage from "@/assets/hero-clinic.jpg";

const Hero = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center gradient-hero pt-20">
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Modern Dental Clinic"
          className="w-full h-full object-cover opacity-10"
        />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-foreground">
            Dr. Rajib Dental Clinic and Implant Center
          </h1>
          <p className="text-xl md:text-2xl text-primary font-semibold mb-4">
            Your Smile, Our Priority
          </p>
          <p className="text-lg md:text-xl text-muted-foreground mb-8">
            Since 2008, providing trusted dental care in Banani, Dhaka
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-12">
            <div className="flex items-center gap-2 text-foreground">
              <MapPin className="text-primary" />
              <span className="text-sm md:text-base">
                House 49, Road 11, Block H, Banani, Dhaka 1213
              </span>
            </div>
            <div className="flex items-center gap-2 text-foreground">
              <Phone className="text-primary" />
              <a href="tel:01711388853" className="text-sm md:text-base hover:text-primary transition-smooth">
                01711-388853
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary-hover text-primary-foreground shadow-medium transition-smooth text-base md:text-lg px-8 py-6"
              onClick={() => window.open('https://wa.me/8801711388853', '_blank')}
            >
              <MessageCircle className="mr-2" />
              Book via WhatsApp
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-secondary transition-smooth text-base md:text-lg px-8 py-6"
              onClick={() => scrollToSection("#gallery")}
            >
              View Gallery
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
