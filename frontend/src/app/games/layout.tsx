import GamesAuthWrapper from "@/components/games/GamesAuthWrapper";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Mental Math & Vedic Math Games for Classes 6-12 | Mathematics Geek",
  description:
    "Timed mental math, Vedic math, multiplication and algebra games for Classes 6-12. Practise speed and accuracy, earn XP and climb the leaderboard.",
  path: "/games",
});

export default function GamesLayout({ children }: { children: React.ReactNode }) {
  return (
    <GamesAuthWrapper>
      {children}
    </GamesAuthWrapper>
  );
}
