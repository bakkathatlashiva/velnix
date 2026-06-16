import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-[0.18em] uppercase transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-cyan-400/20 bg-cyan-400/10 text-cyan-200",
        secondary:
          "border-white/10 bg-white/5 text-white/75",
        outline:
          "border-white/15 bg-transparent text-white/75",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({ className, variant, ...props }) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
