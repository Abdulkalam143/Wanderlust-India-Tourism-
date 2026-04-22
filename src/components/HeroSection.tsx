import { motion } from "framer-motion";
import { Search, MapPin, Calendar, Wallet } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import heroImg from "@/assets/hero-kerala.jpg";

export const HeroSection = () => {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/destinations${destination ? `?q=${encodeURIComponent(destination)}` : ""}`);
  };

  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Kerala backwaters at sunrise"
          className="h-full w-full object-cover animate-slow-zoom"
          width={1920}
          height={1080}
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>

      <div className="container relative z-10 pt-32 pb-20 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block px-4 py-1.5 rounded-full glass text-white text-sm font-medium tracking-wide"
        >
          ✦ Curated journeys across India
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mt-6 font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05]"
        >
          Find where you<br />
          <span className="italic font-normal text-gradient-sunset">truly belong.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-6 max-w-xl mx-auto text-base sm:text-lg text-white/85"
        >
          From Himalayan peaks to coral coasts — handpicked stays, soulful itineraries, prices made for the journey.
        </motion.p>

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-10 max-w-4xl mx-auto glass rounded-2xl md:rounded-full p-2 shadow-glow"
        >
          <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr_auto] gap-2 md:gap-0">
            <Field icon={MapPin} label="Where" placeholder="Goa, Manali, Kerala...">
              <input
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Search a destination"
                className="w-full bg-transparent text-foreground placeholder:text-muted-foreground outline-none text-sm font-medium"
              />
            </Field>
            <Field icon={Calendar} label="When" placeholder="Add date" divider>
              <input
                type="date"
                className="w-full bg-transparent text-foreground outline-none text-sm font-medium"
              />
            </Field>
            <Field icon={Wallet} label="Budget" placeholder="₹ Any" divider>
              <select className="w-full bg-transparent text-foreground outline-none text-sm font-medium cursor-pointer">
                <option>Any budget</option>
                <option>Under ₹15,000</option>
                <option>₹15,000 – ₹25,000</option>
                <option>₹25,000+</option>
              </select>
            </Field>
            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-gradient-sunset text-secondary-foreground font-semibold px-6 py-4 md:py-3 rounded-xl md:rounded-full shadow-soft hover:scale-[1.03] transition-smooth"
            >
              <Search className="h-4 w-4" />
              <span>Search</span>
            </button>
          </div>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-12 flex flex-wrap justify-center gap-6 sm:gap-12 text-white/80"
        >
          {[
            ["50K+", "Happy travelers"],
            ["120+", "Destinations"],
            ["4.9★", "Average rating"],
          ].map(([n, l]) => (
            <div key={l} className="text-center">
              <div className="font-display text-2xl sm:text-3xl font-bold text-white">{n}</div>
              <div className="text-xs sm:text-sm uppercase tracking-wider">{l}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const Field = ({
  icon: Icon,
  label,
  children,
  divider,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  placeholder?: string;
  children: React.ReactNode;
  divider?: boolean;
}) => (
  <div className={`relative flex items-center gap-3 px-5 py-3 rounded-xl md:rounded-full hover:bg-foreground/5 transition-smooth ${divider ? "md:before:absolute md:before:left-0 md:before:top-2 md:before:bottom-2 md:before:w-px md:before:bg-border" : ""}`}>
    <Icon className="h-5 w-5 text-secondary shrink-0" />
    <div className="flex-1 min-w-0 text-left">
      <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</div>
      {children}
    </div>
  </div>
);
