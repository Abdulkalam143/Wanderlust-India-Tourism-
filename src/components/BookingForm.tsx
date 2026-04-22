import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Users, Package, Check } from "lucide-react";
import { useState } from "react";
import type { Destination } from "@/utils/destinations";
import { useToast } from "@/hooks/use-toast";

const packages = [
  { id: "explorer", name: "Explorer", multiplier: 1, perks: ["Stay & Breakfast", "Sightseeing", "Airport pickup"] },
  { id: "premium", name: "Premium", multiplier: 1.5, perks: ["Boutique stay", "All meals", "Private guide", "Experiences"] },
  { id: "luxe", name: "Luxe", multiplier: 2.4, perks: ["5★ resort", "Private chef", "Spa & wellness", "Helicopter ride"] },
];

export const BookingForm = ({ d, open, onClose }: { d: Destination; open: boolean; onClose: () => void }) => {
  const [date, setDate] = useState("");
  const [travelers, setTravelers] = useState(2);
  const [pkg, setPkg] = useState("explorer");
  const { toast } = useToast();

  const selected = packages.find((p) => p.id === pkg)!;
  const total = Math.round(d.price * selected.multiplier * travelers);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Trip reserved! ✦",
      description: `Your ${selected.name} journey to ${d.name} is on hold. Check your email.`,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-foreground/40 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <motion.form
            onClick={(e) => e.stopPropagation()}
            onSubmit={submit}
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="bg-background rounded-t-3xl sm:rounded-3xl shadow-glow w-full max-w-2xl max-h-[92vh] overflow-y-auto"
          >
            <div className="sticky top-0 bg-background/95 backdrop-blur-md flex items-center justify-between p-6 border-b border-border">
              <div>
                <div className="text-xs uppercase tracking-wider text-secondary font-semibold">Booking</div>
                <h3 className="font-display text-2xl font-bold">{d.name}</h3>
              </div>
              <button onClick={onClose} className="p-2 rounded-full hover:bg-muted" aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <Field icon={Calendar} label="Travel date">
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-transparent outline-none font-medium"
                  />
                </Field>
                <Field icon={Users} label="Travelers">
                  <div className="flex items-center justify-between">
                    <button type="button" onClick={() => setTravelers(Math.max(1, travelers - 1))} className="h-7 w-7 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-smooth font-bold">−</button>
                    <span className="font-semibold">{travelers} {travelers === 1 ? "person" : "people"}</span>
                    <button type="button" onClick={() => setTravelers(travelers + 1)} className="h-7 w-7 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-smooth font-bold">+</button>
                  </div>
                </Field>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Package className="h-4 w-4 text-secondary" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Choose your package</span>
                </div>
                <div className="grid sm:grid-cols-3 gap-3">
                  {packages.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPkg(p.id)}
                      className={`text-left p-4 rounded-2xl border-2 transition-smooth ${
                        pkg === p.id ? "border-primary bg-primary/5 shadow-soft" : "border-border hover:border-primary/50"
                      }`}
                    >
                      <div className="flex justify-between items-baseline">
                        <span className="font-display font-bold text-lg">{p.name}</span>
                        <span className="text-xs text-muted-foreground">×{p.multiplier}</span>
                      </div>
                      <ul className="mt-2 space-y-1">
                        {p.perks.map((perk) => (
                          <li key={perk} className="text-[11px] text-muted-foreground flex items-start gap-1">
                            <Check className="h-3 w-3 text-secondary shrink-0 mt-0.5" /> {perk}
                          </li>
                        ))}
                      </ul>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-muted rounded-2xl p-5">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">{selected.name} × {travelers}</span>
                  <span>₹{(d.price * selected.multiplier).toLocaleString("en-IN")} / person</span>
                </div>
                <div className="flex justify-between text-sm mb-3">
                  <span className="text-muted-foreground">Taxes & fees</span>
                  <span>Included</span>
                </div>
                <div className="flex justify-between items-baseline pt-3 border-t border-border">
                  <span className="font-semibold">Total</span>
                  <span className="font-display text-3xl font-bold text-primary">₹{total.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <button type="submit" className="w-full py-4 rounded-2xl bg-gradient-sunset text-secondary-foreground font-semibold shadow-glow hover:scale-[1.02] transition-smooth">
                Reserve this journey
              </button>
              <p className="text-center text-xs text-muted-foreground">You won't be charged yet — we'll confirm by email.</p>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Field = ({ icon: Icon, label, children }: { icon: React.ComponentType<{ className?: string }>; label: string; children: React.ReactNode }) => (
  <div className="border-2 border-border rounded-2xl p-3.5 hover:border-primary/50 transition-smooth">
    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
      <Icon className="h-3.5 w-3.5 text-secondary" />
      {label}
    </div>
    {children}
  </div>
);
