import { Sparkles } from "lucide-react";

interface SatGeniusLogoProps {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
}

/**
 * Reusable SAT Genius product identity lockup with clear "By Mathematics Geeks" association.
 */
export default function SatGeniusLogo({
  size = "md",
  showTagline = false,
}: SatGeniusLogoProps) {
  const iconBoxClasses =
    size === "sm"
      ? "h-9 w-9 rounded-xl"
      : size === "lg"
      ? "h-14 w-14 rounded-2xl"
      : "h-11 w-11 rounded-2xl";

  const titleClasses =
    size === "sm"
      ? "text-base"
      : size === "lg"
      ? "text-2xl sm:text-3xl"
      : "text-xl";

  return (
    <div className="inline-flex items-center gap-3">
      <div
        className={`${iconBoxClasses} relative flex shrink-0 items-center justify-center bg-gradient-to-br from-[#0e7490] via-[#0891b2] to-[#d97706] shadow-md border border-white/60`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className={size === "sm" ? "h-5 w-5" : size === "lg" ? "h-8 w-8" : "h-6 w-6"}
        >
          <path
            d="M16 5L4 11L16 17L28 11L16 5Z"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9 14.5V21.5C9 23.5 12.1 25.5 16 25.5C19.9 25.5 23 23.5 23 21.5V14.5"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="25.5" cy="19.5" r="2.2" fill="#FEF3C7" />
        </svg>
      </div>

      <div className="flex flex-col leading-tight">
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className={`${titleClasses} font-extrabold tracking-tight bg-gradient-to-r from-[#0e7490] via-[#0891b2] to-[#d97706] bg-clip-text text-transparent`}
          >
            SAT Genius
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#f0fdfa] text-[#0e7490] border border-[#0891b2]/25">
            <Sparkles className="h-2.5 w-2.5 text-[#d97706]" />
            By Mathematics Geeks
          </span>
        </div>

        {showTagline && (
          <span className="text-xs font-medium text-[#4b5563] mt-0.5 italic">
            Your Smarter Path to SAT Excellence.
          </span>
        )}
      </div>
    </div>
  );
}
