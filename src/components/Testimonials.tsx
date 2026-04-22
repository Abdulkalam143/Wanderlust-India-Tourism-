import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ananya Sharma",
    location: "Mumbai",
    text: "The Kerala houseboat trip was poetry in motion. Every detail handled — we just had to breathe it in.",
    avatar: "🌸",
  },
  {
    name: "Rohan Verma",
    location: "Delhi",
    text: "Ladakh broke me open in the best way. Wanderlust didn't just plan a trip — they curated a memory.",
    avatar: "🏔️",
  },
  {
    name: "Priya & Arjun",
    location: "Bengaluru",
    text: "Our Udaipur honeymoon felt like stepping into a painting. The rooftop dinner at Lake Pichola? Unforgettable.",
    avatar: "💛",
  },
];

export const Testimonials = () => {
  return (
    <section className="py-20 md:py-28 bg-muted/40">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-sm font-semibold tracking-wider uppercase text-secondary">
            ✦ Loved by travelers
          </span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold leading-tight">
            Words from the <span className="italic">road.</span>
          </h2>
        </motion.div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-card rounded-3xl p-8 shadow-soft border border-border hover:shadow-glow transition-smooth"
            >
              <div className="flex gap-0.5 text-accent mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-accent" />
                ))}
              </div>
              <p className="font-display text-lg italic leading-relaxed text-foreground/90">
                "{t.text}"
              </p>
              <div className="mt-6 flex items-center gap-3 pt-6 border-t border-border">
                <div className="h-12 w-12 rounded-full bg-gradient-sunset flex items-center justify-center text-2xl">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm text-muted-foreground">{t.location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
