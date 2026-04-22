import { motion } from "framer-motion";
import { regions } from "@/utils/destinations";
import { cn } from "@/lib/utils";

type Props = {
  region: string;
  setRegion: (r: string) => void;
  budget: number;
  setBudget: (n: number) => void;
  minRating: number;
  setMinRating: (n: number) => void;
  query: string;
  setQuery: (q: string) => void;
};

export const FilterSidebar = ({ region, setRegion, budget, setBudget, minRating, setMinRating, query, setQuery }: Props) => {
  return (
    <motion.aside
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="lg:sticky lg:top-28 bg-card rounded-3xl p-6 shadow-card border border-border h-fit"
    >
      <h3 className="font-display text-xl font-bold mb-6">Refine your search</h3>

      <div className="mb-6">
        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Search</label>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Try 'Goa' or 'mountain'"
          className="mt-2 w-full px-4 py-2.5 rounded-xl bg-muted border border-transparent focus:border-primary outline-none text-sm transition-smooth"
        />
      </div>

      <div className="mb-6">
        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Region</label>
        <div className="mt-3 flex flex-wrap gap-2">
          {regions.map((r) => (
            <button
              key={r}
              onClick={() => setRegion(r)}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-xs font-medium transition-smooth border",
                region === r
                  ? "bg-primary text-primary-foreground border-primary shadow-soft"
                  : "border-border hover:border-primary"
              )}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <div className="flex justify-between items-baseline">
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Max Budget</label>
          <span className="font-display text-base font-bold text-primary">₹{budget.toLocaleString("en-IN")}</span>
        </div>
        <input
          type="range"
          min={5000}
          max={40000}
          step={1000}
          value={budget}
          onChange={(e) => setBudget(+e.target.value)}
          className="mt-3 w-full accent-secondary"
        />
        <div className="flex justify-between text-[11px] text-muted-foreground mt-1">
          <span>₹5K</span><span>₹40K</span>
        </div>
      </div>

      <div>
        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Min Rating</label>
        <div className="mt-3 flex gap-2">
          {[0, 4, 4.5, 4.8].map((r) => (
            <button
              key={r}
              onClick={() => setMinRating(r)}
              className={cn(
                "flex-1 py-2 rounded-xl text-xs font-semibold transition-smooth border",
                minRating === r
                  ? "bg-secondary text-secondary-foreground border-secondary"
                  : "border-border hover:border-secondary"
              )}
            >
              {r === 0 ? "Any" : `${r}★+`}
            </button>
          ))}
        </div>
      </div>
    </motion.aside>
  );
};
