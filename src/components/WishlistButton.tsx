import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useWishlist } from "@/hooks/useWishlist";
import { cn } from "@/lib/utils";

export const WishlistButton = ({ id, className }: { id: string; className?: string }) => {
  const { has, toggle } = useWishlist();
  const active = has(id);
  return (
    <motion.button
      whileTap={{ scale: 0.85 }}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(id);
      }}
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
      className={cn(
        "p-2.5 rounded-full glass shadow-soft transition-smooth hover:scale-110",
        className,
      )}
    >
      <Heart
        className={cn(
          "h-5 w-5 transition-smooth",
          active ? "fill-secondary text-secondary" : "text-foreground"
        )}
      />
    </motion.button>
  );
};
