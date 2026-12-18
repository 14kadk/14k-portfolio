import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
  size?: number;
  variant?: "final" | "monogram";
  title?: string;
}

/**
 * Exact geometric 14K brand mark traced from materials/personal/logo/14k-logo-reference.png.
 * Left monogram encodes 1-4-K in a 100x100 square; final mark rotates it 90 degrees clockwise.
 */
export function BrandMark({
  className,
  size = 32,
  variant = "final",
  title = "14K Brand Mark",
}: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("inline-block shrink-0 text-text-primary", className)}
      role="img"
      aria-label={title}
    >
      <title>{title}</title>
      <g
        transform={variant === "final" ? "rotate(90 50 50)" : undefined}
        stroke="currentColor"
        strokeWidth="10.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* 1 vertical bar (top horizontal bar in final rotated mark) */}
        <path d="M 5.5 5.5 L 5.5 94.5" />
        {/* 4 diagonal */}
        <path d="M 5.5 50 L 46.3 5.5" />
        {/* 4 horizontal crossbar */}
        <path d="M 5.5 50 L 46.3 50" />
        {/* Shared 4 / K vertical stem (middle horizontal bar in final mark) */}
        <path d="M 46.3 5.5 L 46.3 94.5" />
        {/* K upper diagonal arm */}
        <path d="M 46.3 50 L 94.5 5.5" />
        {/* K lower diagonal arm */}
        <path d="M 46.3 50 L 94.5 94.5" />
      </g>
    </svg>
  );
}
