import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Star, MapPin } from "lucide-react";
import type { Destination } from "@/utils/destinations";
import { WishlistButton } from "./WishlistButton";

export const DestinationCard = ({ d, index = 0 }: { d: Destination; index?: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <Link to={`/destinations/${d.id}`} className="block">
        <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-card bg-muted">
          <img
            src={d.image}
            alt={d.name}
            loading={index < 3 ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={index < 3 ? "high" : "auto"}
            width={600}
            height={750}
            className="h-full w-full object-cover transition-smooth group-hover:scale-110 duration-700"
          />
          <div className="absolute inset-0 bg-gradient-card-overlay" />

          <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full glass text-xs font-semibold">
            <Star className="h-3.5 w-3.5 fill-accent text-accent" />
            {d.rating}
            <span className="text-muted-foreground font-normal">({d.reviews.toLocaleString()})</span>
          </div>

          <WishlistButton id={d.id} className="absolute top-3 right-3" />

          <div className="absolute inset-x-0 bottom-0 p-5 text-white">
            <div className="flex items-center gap-1 text-xs font-medium opacity-90">
              <MapPin className="h-3.5 w-3.5" /> {d.state}
              <span className="ml-2 px-2 py-0.5 rounded-full bg-white/15 text-[10px] uppercase tracking-wider">
                {d.region}
              </span>
            </div>
            <h3 className="mt-1.5 font-display text-2xl font-bold">{d.name}</h3>
            <p className="text-sm opacity-85 line-clamp-1">{d.tagline}</p>
            <div className="mt-3 flex items-end justify-between">
              <div>
                <span className="text-xs opacity-80">From</span>
                <div className="font-display text-xl font-bold">
                  ₹{d.price.toLocaleString("en-IN")}
                  <span className="text-xs font-sans font-normal opacity-80"> /person</span>
                </div>
              </div>
              <span className="text-xs px-3 py-1.5 rounded-full bg-white text-primary font-semibold opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-smooth">
                View →
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};
