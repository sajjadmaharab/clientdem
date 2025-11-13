import { Card } from "@/components/ui/card";
import { Clock } from "lucide-react";

const Hours = () => {
  const schedule = [
    { day: "Thursday", time: "3:00 PM – 10:00 PM" },
    { day: "Friday", time: "2:30 PM – 10:00 PM" },
    { day: "Saturday", time: "3:00 PM – 10:00 PM" },
    { day: "Sunday", time: "3:00 PM – 10:00 PM" },
    { day: "Monday", time: "3:00 PM – 10:00 PM" },
    { day: "Tuesday", time: "3:00 PM – 10:00 PM" },
    { day: "Wednesday", time: "3:00 PM – 10:00 PM" },
  ];

  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });

  return (
    <section id="hours" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary rounded-full mb-4">
            <Clock className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
            Clinic Hours
          </h2>
          <p className="text-xl text-muted-foreground">
            We're here when you need us
          </p>
        </div>

        <Card className="max-w-2xl mx-auto shadow-large">
          <div className="overflow-hidden">
            <table className="w-full">
              <thead className="bg-secondary">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-bold text-foreground">
                    Day
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-foreground">
                    Time
                  </th>
                </tr>
              </thead>
              <tbody>
                {schedule.map((item, index) => (
                  <tr
                    key={index}
                    className={`border-t border-border ${
                      item.day === today ? "bg-secondary" : "bg-background"
                    } hover:bg-secondary/50 transition-smooth`}
                  >
                    <td className="px-6 py-4 text-foreground font-medium">
                      {item.day}
                      {item.day === today && (
                        <span className="ml-2 text-xs text-primary font-bold">
                          (Today)
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      {item.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Hours;
