import { Card } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const Reviews = () => {
  const reviews = [
    {
      name: "Sarah Ahmed",
      rating: 5,
      text: "Professional service and great care! Dr. Rajib made me feel comfortable throughout my treatment. Highly recommended!",
      date: "2 weeks ago",
    },
    {
      name: "Mohammad Rahman",
      rating: 5,
      text: "Dr. Rajib is very kind and experienced. The clinic is modern and clean. Best dental experience I've had in Dhaka.",
      date: "1 month ago",
    },
    {
      name: "Fatima Khan",
      rating: 5,
      text: "Clean clinic and painless treatment. The staff is very professional and caring. My dental implant procedure was smooth and successful.",
      date: "2 months ago",
    },
  ];

  return (
    <section id="reviews" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
            What Our Patients Say
          </h2>
          <p className="text-xl text-muted-foreground">
            Read testimonials from our satisfied patients
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reviews.map((review, index) => (
            <Card
              key={index}
              className="p-8 shadow-medium hover:shadow-large transition-smooth relative"
            >
              <Quote className="w-10 h-10 text-primary/20 absolute top-4 right-4" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-primary text-primary"
                  />
                ))}
              </div>

              <p className="text-foreground mb-6 leading-relaxed">
                "{review.text}"
              </p>

              <div className="border-t border-border pt-4">
                <p className="font-bold text-foreground">{review.name}</p>
                <p className="text-sm text-muted-foreground">{review.date}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Have you visited our clinic? Share your experience!
          </p>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
