import { cn } from "@/lib/utils";

export function Logo({ className, size = 40 }: { className?: string; size?: number }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg width={size} height={size} viewBox="0 0 210 210" role="img" aria-label="Logo FomaDev-Part">
        <polygon points="100,10 178,55 178,145 100,190 22,145 22,55" className="fill-none stroke-brand" strokeWidth={12} strokeLinejoin="round" />
        <g className="fill-none stroke-brand" strokeWidth={6} strokeLinecap="round">
          <path d="M32 52 L66 73 H88" />
          <circle cx="95" cy="75" r="7" />
          <path d="M32 107 H106" />
          <circle cx="113" cy="107" r="7" />
          <path d="M32 134 H88" />
          <circle cx="95" cy="134" r="7" />
        </g>
        <polygon points="168,126 204,147 204,189 168,210 132,189 132,147" className="fill-background" />
        <polygon points="168,142 190,155 190,181 168,194 146,181 146,155" className="fill-[#F59E0B] stroke-[#F59E0B]" strokeWidth={6} strokeLinejoin="round" />
      </svg>
      <span className="text-lg font-extrabold tracking-tight text-brand sm:text-xl">
        FomaDev<span className="text-primary">-Part</span>
      </span>
    </span>
  );
}