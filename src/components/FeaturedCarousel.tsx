import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { destinations } from "@/utils/destinations";
import { DestinationCard } from "./DestinationCard";

export const FeaturedCarousel = () => {
  const scroller = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <section className="py-20 md:py-28">
      <div className="container">
        <div className="flex items-end justify-between gap-6 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-semibold tracking-wider uppercase text-secondary">
              ✦ Featured journeys
            </span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold max-w-xl leading-tight">
              Stories worth <span className="italic">packing</span> for.
            </h2>
          </motion.div>
          <div className="hidden md:flex gap-2">
            <button onClick={() => scroll(-1)} className="p-3 rounded-full glass shadow-soft hover:scale-110 transition-smooth" aria-label="Previous">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button onClick={() => scroll(1)} className="p-3 rounded-full glass shadow-soft hover:scale-110 transition-smooth" aria-label="Next">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={scroller}
          className="flex gap-5 md:gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide -mx-6 px-6 pb-4"
        >
          {destinations.map((d, i) => (
            <div key={d.id} className="snap-start shrink-0 w-[78%] sm:w-[45%] md:w-[32%] lg:w-[26%]">
              <DestinationCard d={d} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
