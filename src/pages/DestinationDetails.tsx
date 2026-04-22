import { useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Star, MapPin, Clock, Check, Map as MapIcon } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WishlistButton } from "@/components/WishlistButton";
import { BookingForm } from "@/components/BookingForm";
import { destinations } from "@/utils/destinations";

const reviews = [
  { name: "Meera K.", rating: 5, text: "Absolutely magical. Every recommendation hit perfectly.", date: "2 weeks ago" },
  { name: "Aditya R.", rating: 5, text: "The local guides made all the difference. Will book again.", date: "1 month ago" },
  { name: "Sneha P.", rating: 4, text: "Beautiful itinerary, well-paced. Loved the boutique stays.", date: "1 month ago" },
];

const DestinationDetails = () => {
  const { id } = useParams();
  const d = destinations.find((x) => x.id === id);
  const [booking, setBooking] = useState(false);
  const [activeImg, setActiveImg] = useState(0);

  if (!d) return <Navigate to="/destinations" replace />;

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero banner */}
      <section className="relative h-[70vh] min-h-[500px]">
        <img src={d.gallery[activeImg]} alt={d.name} fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="container relative z-10 h-full flex flex-col justify-end pb-12">
          <Link to="/destinations" className="inline-flex items-center gap-2 text-white/90 hover:text-white mb-6 w-fit glass px-3 py-1.5 rounded-full text-sm">
            <ArrowLeft className="h-4 w-4" /> All destinations
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap items-end justify-between gap-6 text-white"
          >
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-3 text-sm">
                <span className="px-3 py-1 rounded-full glass">{d.region}</span>
                <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {d.state}</span>
              </div>
              <h1 className="font-display text-5xl md:text-7xl font-bold leading-[1.05]">{d.name}</h1>
              <p className="mt-3 text-lg md:text-xl text-white/85 italic font-display">{d.tagline}</p>
            </div>
            <WishlistButton id={d.id} className="!bg-white !text-foreground" />
          </motion.div>
        </div>
      </section>

      <main className="container py-16">
        <div className="grid lg:grid-cols-[1fr_400px] gap-12">
          <div>
            {/* Stats */}
            <div className="flex flex-wrap gap-6 pb-8 border-b border-border">
              <Stat icon={<Star className="h-4 w-4 fill-accent text-accent" />} label="Rating" value={`${d.rating} (${d.reviews.toLocaleString()} reviews)`} />
              <Stat icon={<Clock className="h-4 w-4 text-secondary" />} label="Duration" value={d.duration} />
              <Stat icon={<MapPin className="h-4 w-4 text-secondary" />} label="Region" value={d.region} />
            </div>

            {/* About */}
            <section className="py-10">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">About this place</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">{d.description}</p>
            </section>

            {/* Highlights */}
            <section className="py-6">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">Trip highlights</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {d.highlights.map((h, i) => (
                  <motion.div
                    key={h}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3 p-4 rounded-2xl bg-muted/60 hover:bg-muted transition-smooth"
                  >
                    <div className="h-9 w-9 rounded-full bg-gradient-sunset flex items-center justify-center shrink-0">
                      <Check className="h-4 w-4 text-secondary-foreground" strokeWidth={3} />
                    </div>
                    <span className="font-medium">{h}</span>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Gallery */}
            <section className="py-10">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">Gallery</h2>
              <div className="aspect-[16/10] rounded-3xl overflow-hidden shadow-card mb-3">
                <img src={d.gallery[activeImg]} alt={`${d.name} ${activeImg + 1}`} loading="lazy" decoding="async" className="h-full w-full object-cover" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                {d.gallery.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`aspect-video rounded-2xl overflow-hidden transition-smooth ${activeImg === i ? "ring-4 ring-secondary scale-95" : "hover:scale-95 opacity-70 hover:opacity-100"}`}
                  >
                    <img src={img} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </section>

            {/* Map placeholder */}
            <section className="py-10">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">Location</h2>
              <div className="aspect-[16/9] rounded-3xl bg-gradient-ocean flex items-center justify-center text-primary-foreground shadow-card relative overflow-hidden">
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 30% 40%, hsl(var(--accent)) 0, transparent 40%), radial-gradient(circle at 70% 60%, hsl(var(--secondary)) 0, transparent 50%)" }} />
                <div className="relative text-center">
                  <MapIcon className="h-12 w-12 mx-auto mb-3 animate-float" />
                  <div className="font-display text-2xl font-bold">{d.name}</div>
                  <div className="text-sm opacity-80">{d.state}, India</div>
                </div>
              </div>
            </section>

            {/* Reviews */}
            <section className="py-10">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">What travelers say</h2>
              <div className="space-y-4">
                {reviews.map((r, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="bg-card rounded-2xl p-6 border border-border shadow-card"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-gradient-sunset flex items-center justify-center text-secondary-foreground font-bold">
                          {r.name[0]}
                        </div>
                        <div>
                          <div className="font-semibold">{r.name}</div>
                          <div className="text-xs text-muted-foreground">{r.date}</div>
                        </div>
                      </div>
                      <div className="flex">
                        {Array.from({ length: r.rating }).map((_, j) => (
                          <Star key={j} className="h-4 w-4 fill-accent text-accent" />
                        ))}
                      </div>
                    </div>
                    <p className="text-foreground/80">{r.text}</p>
                  </motion.div>
                ))}
              </div>
            </section>
          </div>

          {/* Booking sidebar */}
          <aside className="lg:sticky lg:top-28 h-fit">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-card rounded-3xl p-7 shadow-glow border border-border"
            >
              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-display text-4xl font-bold text-primary">₹{d.price.toLocaleString("en-IN")}</span>
                <span className="text-sm text-muted-foreground">/ person</span>
              </div>
              <div className="flex items-center gap-1 text-sm">
                <Star className="h-4 w-4 fill-accent text-accent" />
                <span className="font-semibold">{d.rating}</span>
                <span className="text-muted-foreground">· {d.reviews.toLocaleString()} reviews</span>
              </div>

              <div className="my-6 p-4 rounded-2xl bg-muted/60 text-sm">
                <div className="flex justify-between mb-1.5"><span className="text-muted-foreground">Duration</span><span className="font-medium">{d.duration}</span></div>
                <div className="flex justify-between mb-1.5"><span className="text-muted-foreground">Group size</span><span className="font-medium">2–12 people</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Best season</span><span className="font-medium">Oct – Mar</span></div>
              </div>

              <button onClick={() => setBooking(true)} className="w-full py-4 rounded-2xl bg-gradient-sunset text-secondary-foreground font-semibold shadow-glow hover:scale-[1.02] transition-smooth">
                Book this journey
              </button>
              <p className="mt-3 text-center text-xs text-muted-foreground">Free cancellation up to 7 days before</p>
            </motion.div>
          </aside>
        </div>
      </main>

      <BookingForm d={d} open={booking} onClose={() => setBooking(false)} />
      <Footer />
    </div>
  );
};

const Stat = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <div>
    <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{label}</div>
    <div className="mt-1 flex items-center gap-1.5 font-semibold">{icon} {value}</div>
  </div>
);

export default DestinationDetails;
