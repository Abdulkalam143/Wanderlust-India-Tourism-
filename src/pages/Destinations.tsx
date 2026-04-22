import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FilterSidebar } from "@/components/FilterSidebar";
import { DestinationCard } from "@/components/DestinationCard";
import { destinations } from "@/utils/destinations";
import { SlidersHorizontal } from "lucide-react";

const Destinations = () => {
  const [params] = useSearchParams();
  const [region, setRegion] = useState("All");
  const [budget, setBudget] = useState(40000);
  const [minRating, setMinRating] = useState(0);
  const [query, setQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const q = params.get("q");
    if (q) setQuery(q);
  }, [params]);

  const filtered = useMemo(() => {
    return destinations.filter((d) => {
      if (region !== "All" && d.region !== region) return false;
      if (d.price > budget) return false;
      if (d.rating < minRating) return false;
      if (query && !`${d.name} ${d.state} ${d.region} ${d.tagline}`.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [region, budget, minRating, query]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12 max-w-3xl"
          >
            <span className="text-sm font-semibold tracking-wider uppercase text-secondary">
              ✦ {filtered.length} {filtered.length === 1 ? "journey" : "journeys"} found
            </span>
            <h1 className="mt-3 font-display text-5xl md:text-6xl font-bold leading-tight">
              Find your next<br /><span className="italic">obsession.</span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Curated trips across India — from misty Himalayan valleys to the warm sands of the south.
            </p>
          </motion.div>

          <button
            onClick={() => setShowFilters((s) => !s)}
            className="lg:hidden mb-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground font-medium text-sm"
          >
            <SlidersHorizontal className="h-4 w-4" /> {showFilters ? "Hide" : "Show"} filters
          </button>

          <div className="grid lg:grid-cols-[280px_1fr] gap-8">
            <div className={showFilters ? "block" : "hidden lg:block"}>
              <FilterSidebar {...{ region, setRegion, budget, setBudget, minRating, setMinRating, query, setQuery }} />
            </div>

            <div>
              {filtered.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-20 bg-muted/40 rounded-3xl"
                >
                  <div className="text-6xl mb-4">🧭</div>
                  <h3 className="font-display text-2xl font-bold">No journeys match yet</h3>
                  <p className="text-muted-foreground mt-2">Try widening your filters.</p>
                </motion.div>
              ) : (
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
                  {filtered.map((d, i) => (
                    <DestinationCard key={d.id} d={d} index={i} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Destinations;
