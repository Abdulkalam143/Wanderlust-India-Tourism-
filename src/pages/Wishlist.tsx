import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Heart, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DestinationCard } from "@/components/DestinationCard";
import { destinations } from "@/utils/destinations";
import { useWishlist } from "@/hooks/useWishlist";

const Wishlist = () => {
  const { ids } = useWishlist();
  const items = destinations.filter((d) => ids.includes(d.id));

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <span className="text-sm font-semibold tracking-wider uppercase text-secondary flex items-center gap-2">
              <Heart className="h-4 w-4 fill-secondary" /> Your saved trips
            </span>
            <h1 className="mt-3 font-display text-5xl md:text-6xl font-bold leading-tight">
              Dreams in the<br /><span className="italic">making.</span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-xl">
              {items.length === 0
                ? "Tap the heart on any destination to save it for later."
                : `${items.length} ${items.length === 1 ? "place" : "places"} ready when you are.`}
            </p>
          </motion.div>

          {items.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20 bg-muted/40 rounded-3xl"
            >
              <div className="text-7xl mb-6 animate-float">💛</div>
              <h3 className="font-display text-3xl font-bold mb-2">Your wishlist is empty</h3>
              <p className="text-muted-foreground max-w-md mx-auto mb-8">
                Start exploring and save the journeys that move you.
              </p>
              <Link to="/destinations" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-sunset text-secondary-foreground font-semibold shadow-glow hover:scale-105 transition-smooth">
                Discover destinations <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((d, i) => (
                <DestinationCard key={d.id} d={d} index={i} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Wishlist;
