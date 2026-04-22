import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { FeaturedCarousel } from "@/components/FeaturedCarousel";
import { Testimonials } from "@/components/Testimonials";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { destinations } from "@/utils/destinations";
import { ArrowRight } from "lucide-react";

const Index = () => {
  const trending = destinations.slice(0, 4);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturedCarousel />

        {/* Trending Section */}
        <section className="py-20 md:py-28 bg-muted/30">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-end mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-sm font-semibold tracking-wider uppercase text-secondary">
                  ✦ Trending now
                </span>
                <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold leading-tight">
                  Where India is<br /><span className="italic">going this season.</span>
                </h2>
              </motion.div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-muted-foreground text-lg max-w-md lg:justify-self-end"
              >
                The most-loved destinations this month. Booked weekly, raved about always.
              </motion.p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {trending.map((d, i) => (
                <motion.div
                  key={d.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                >
                  <Link to={`/destinations/${d.id}`} className="group block">
                    <div className="relative aspect-square rounded-3xl overflow-hidden shadow-card mb-4">
                      <img src={d.image} alt={d.name} loading="lazy" decoding="async" width={600} height={600} className="h-full w-full object-cover transition-smooth group-hover:scale-110 duration-700" />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground text-[11px] font-bold uppercase">
                        #{i + 1} Trending
                      </span>
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-display text-xl font-bold group-hover:text-primary transition-smooth">{d.name}</h3>
                        <p className="text-sm text-muted-foreground">{d.duration}</p>
                      </div>
                      <span className="font-display font-bold text-primary">₹{(d.price/1000).toFixed(0)}K</span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-12 text-center"
            >
              <Link to="/destinations" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary-glow transition-smooth shadow-soft">
                View all destinations <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </section>

        <Testimonials />

        {/* CTA */}
        <section className="py-20 md:py-28">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden bg-gradient-ocean p-10 md:p-20 text-center text-primary-foreground shadow-glow"
            >
              <div className="absolute -top-20 -right-20 h-80 w-80 rounded-full bg-secondary/30 blur-3xl animate-float" />
              <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-accent/20 blur-3xl animate-float" style={{ animationDelay: "2s" }} />
              <div className="relative">
                <h2 className="font-display text-4xl md:text-6xl font-bold leading-tight">
                  Your next chapter is <span className="italic text-accent">waiting.</span>
                </h2>
                <p className="mt-4 max-w-xl mx-auto text-primary-foreground/80 text-lg">
                  Join 50,000+ travelers exploring India the slow, soulful way.
                </p>
                <Link to="/destinations" className="mt-8 inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-sunset text-secondary-foreground font-semibold shadow-glow hover:scale-105 transition-smooth">
                  Begin your journey <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
