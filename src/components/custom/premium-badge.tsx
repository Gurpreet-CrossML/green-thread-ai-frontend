import { cn } from "@/lib/utils";

export function PremiumBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex w-fit shrink-0 items-center gap-1 rounded-full border-2 border-[#ffe066] bg-[linear-gradient(45deg,#e78a00,#ffe500)] px-2.5 py-1 text-[11px] leading-none font-extrabold text-[#1a1a1a] uppercase shadow-md",
        className,
      )}
    >
      ⭐ Premium
    </span>
  );
}
