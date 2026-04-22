import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Heart, Moon, Sun, Compass } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { useWishlist } from "@/hooks/useWishlist";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Home" },
  { to: "/destinations", label: "Destinations" },
  { to: "/wishlist", label: "Wishlist" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();
  const { ids } = useWishlist();
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const onHomeTop = pathname === "/" && !scrolled;

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-smooth",
        scrolled ? "glass shadow-soft py-3" : "py-5",
      )}
    >
      <div className="container flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className={cn(
            "p-2 rounded-xl bg-gradient-sunset shadow-glow transition-smooth group-hover:scale-110",
          )}>
            <Compass className="h-5 w-5 text-secondary-foreground" strokeWidth={2.5} />
          </span>
          <span className={cn(
            "font-display text-2xl font-bold tracking-tight transition-smooth",
            onHomeTop ? "text-white" : "text-foreground"
          )}>
            Wanderlust
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                cn(
                  "relative px-4 py-2 text-sm font-medium rounded-full transition-smooth",
                  onHomeTop ? "text-white/90 hover:text-white" : "text-foreground/80 hover:text-foreground",
                  isActive && (onHomeTop ? "text-white" : "text-primary")
                )
              }
            >
              {({ isActive }) => (
                <>
                  {l.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className={cn(
                        "absolute inset-0 rounded-full -z-10",
                        onHomeTop ? "bg-white/15" : "bg-muted"
                      )}
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/wishlist"
            className={cn(
              "relative p-2.5 rounded-full transition-smooth hidden sm:flex",
              onHomeTop ? "text-white hover:bg-white/15" : "text-foreground hover:bg-muted",
            )}
            aria-label="Wishlist"
          >
            <Heart className="h-5 w-5" />
            {ids.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-5 w-5 text-[11px] font-bold rounded-full bg-secondary text-secondary-foreground flex items-center justify-center">
                {ids.length}
              </span>
            )}
          </Link>

          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className={cn(
              "p-2.5 rounded-full transition-smooth",
              onHomeTop ? "text-white hover:bg-white/15" : "text-foreground hover:bg-muted",
            )}
          >
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          <Link
            to="/destinations"
            className="hidden md:inline-flex items-center px-5 py-2.5 rounded-full bg-gradient-sunset text-secondary-foreground font-semibold text-sm shadow-glow hover:scale-105 transition-smooth"
          >
            Explore
          </Link>

          <button
            onClick={() => setOpen((o) => !o)}
            className={cn(
              "md:hidden p-2.5 rounded-full transition-smooth",
              onHomeTop ? "text-white hover:bg-white/15" : "text-foreground hover:bg-muted",
            )}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-border overflow-hidden"
          >
            <nav className="container py-6 flex flex-col gap-1">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className={({ isActive }) =>
                    cn(
                      "px-4 py-3 rounded-xl font-medium transition-smooth",
                      isActive ? "bg-primary text-primary-foreground" : "hover:bg-muted"
                    )
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <Link
                to="/destinations"
                className="mt-2 px-4 py-3 rounded-xl bg-gradient-sunset text-secondary-foreground font-semibold text-center"
              >
                Start Exploring
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
