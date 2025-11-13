import { MessageCircle, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">
              Dr. Rajib Dental Clinic
            </h3>
            <p className="text-background/80 mb-4">
              Your trusted dental care partner in Banani since 2008. 
              Expert care, modern technology, and a commitment to your smile.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#about"
                  className="text-background/80 hover:text-background transition-smooth"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-background/80 hover:text-background transition-smooth"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#hours"
                  className="text-background/80 hover:text-background transition-smooth"
                >
                  Clinic Hours
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-background/80 hover:text-background transition-smooth"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-1" />
                <span className="text-background/80 text-sm">
                  House 49, Road 11, Block H, Banani, Dhaka 1213
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5" />
                <a
                  href="tel:01711388853"
                  className="text-background/80 hover:text-background transition-smooth"
                >
                  01711-388853
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                <a
                  href="https://wa.me/8801711388853"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-background/80 hover:text-background transition-smooth"
                >
                  WhatsApp Available
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center">
          <p className="text-background/80">
            © {currentYear} Dr. Rajib Dental Clinic and Implant Center. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
