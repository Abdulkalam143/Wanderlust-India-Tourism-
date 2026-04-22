import { Compass, Instagram, Twitter, Facebook, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground pt-20 pb-8">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2 max-w-sm">
            <Link to="/" className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-gradient-sunset">
                <Compass className="h-5 w-5 text-secondary-foreground" strokeWidth={2.5} />
              </span>
              <span className="font-display text-2xl font-bold">Wanderlust</span>
            </Link>
            <p className="mt-4 text-primary-foreground/70 leading-relaxed">
              Curated travel experiences across India. From Himalayan trails to southern shores —
              your next story starts here.
            </p>
            <div className="mt-6 flex gap-2">
              {[Instagram, Twitter, Facebook, Mail].map((Icon, i) => (
                <a key={i} href="#" className="p-2.5 rounded-full bg-primary-foreground/10 hover:bg-secondary transition-smooth">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {[
            { title: "Explore", links: ["Destinations", "Tours", "Wishlist", "Stories"] },
            { title: "Company", links: ["About", "Careers", "Press", "Contact"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-lg font-bold mb-4">{col.title}</h4>
              <ul className="space-y-3 text-primary-foreground/70 text-sm">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="hover:text-accent transition-smooth">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-primary-foreground/10 flex flex-col sm:flex-row justify-between gap-4 text-sm text-primary-foreground/60">
          <p>© {new Date().getFullYear()} Wanderlust India. Made with ❤ for travelers.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-accent transition-smooth">Privacy</a>
            <a href="#" className="hover:text-accent transition-smooth">Terms</a>
            <a href="#" className="hover:text-accent transition-smooth">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
