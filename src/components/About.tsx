import { Card } from "@/components/ui/card";
import { Award, GraduationCap, Users } from "lucide-react";
import doctorImage from "@/assets/doctor-rajib-portrait.jpg";

const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
            Welcome to Dr. Rajib Dental Clinic and Implant Center
          </h2>
          <p className="text-xl text-primary font-semibold">
            Discover a confident new smile at Banani's trusted dental care destination
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="animate-fade-in">
            <img
              src={doctorImage}
              alt="Dr. Rajib Kumar Banik"
              className="rounded-2xl shadow-large w-full max-w-md mx-auto"
            />
          </div>

          <div className="space-y-6 animate-fade-in">
            <p className="text-lg text-foreground leading-relaxed">
              Since 2008, we've proudly served the Banani Model Town community with expert dental care.
            </p>
            <p className="text-lg text-foreground leading-relaxed">
              Led by <span className="font-semibold text-primary">Dr. Rajib Kumar Banik</span>, 
              Dental Surgeon and Associate Professor at Bangladesh Medical University, our clinic 
              combines academic excellence with cutting-edge technology.
            </p>
            <p className="text-lg text-foreground leading-relaxed">
              Dr. Rajib is a certified implantologist from Zurich University, bringing world-class 
              dental expertise to every patient.
            </p>
            <p className="text-lg text-foreground leading-relaxed">
              Whether you need a routine checkup, cosmetic treatment, or advanced implant surgery, 
              we're dedicated to ensuring your smile stays healthy and beautiful for years to come.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="p-8 text-center shadow-medium hover:shadow-large transition-smooth">
            <div className="bg-secondary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-foreground">15+ Years Experience</h3>
            <p className="text-muted-foreground">
              Trusted dental care since 2008
            </p>
          </Card>

          <Card className="p-8 text-center shadow-medium hover:shadow-large transition-smooth">
            <div className="bg-secondary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <GraduationCap className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-foreground">World-Class Training</h3>
            <p className="text-muted-foreground">
              Certified implantologist from Zurich University
            </p>
          </Card>

          <Card className="p-8 text-center shadow-medium hover:shadow-large transition-smooth">
            <div className="bg-secondary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-foreground">Thousands of Happy Patients</h3>
            <p className="text-muted-foreground">
              Building confident smiles across Banani
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;
