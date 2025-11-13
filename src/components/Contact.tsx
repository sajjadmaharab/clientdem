import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
            Get In Touch
          </h2>
          <p className="text-xl text-muted-foreground">
            We're here to help you with all your dental needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <Card className="p-8 shadow-large">
            <h3 className="text-2xl font-bold mb-6 text-foreground">
              Contact Information
            </h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-secondary w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-1">Address</p>
                  <p className="text-muted-foreground">
                    U.S. Polo Assn. Banani, Lift 5<br />
                    House 49, Road 11, Block H<br />
                    Banani, Dhaka 1213, Bangladesh
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-secondary w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-1">Phone</p>
                  <a
                    href="tel:01711388853"
                    className="text-muted-foreground hover:text-primary transition-smooth"
                  >
                    01711-388853
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-secondary w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-1">WhatsApp</p>
                  <p className="text-muted-foreground">
                    Available for appointments and inquiries
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-secondary w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-1">Email</p>
                  <a
                    href="mailto:info@drrajibdental.com"
                    className="text-muted-foreground hover:text-primary transition-smooth"
                  >
                    info@drrajibdental.com
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-border">
              <Button
                size="lg"
                className="w-full bg-primary hover:bg-primary-hover text-primary-foreground shadow-medium transition-smooth"
                onClick={() => window.open('https://wa.me/8801711388853', '_blank')}
              >
                <MessageCircle className="mr-2" />
                Book Appointment via WhatsApp
              </Button>
            </div>
          </Card>

          <Card className="p-8 shadow-large">
            <h3 className="text-2xl font-bold mb-6 text-foreground">
              Find Us
            </h3>
            <div className="aspect-video bg-muted rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.7399!2d90.4019!3d23.7945!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDQ3JzQwLjIiTiA5MMKwMjQnMDYuOCJF!5e0!3m2!1sen!2sbd!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Dr. Rajib Dental Clinic Location"
              />
            </div>
            <p className="text-sm text-muted-foreground mt-4 text-center">
              Located in U.S. Polo Assn. Building, Banani
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
