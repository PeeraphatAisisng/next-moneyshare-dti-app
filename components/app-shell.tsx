import type { ReactNode } from "react";
import AmbientBackground from "@/components/ambient-background";
import DepthParallax from "@/components/depth-parallax";
import HeroBackground from "@/components/hero-background";
import PointerGlow from "@/components/pointer-glow";

type AppShellProps = {
  children: ReactNode;
  hero?: boolean;
  framed?: boolean;
};

export default function AppShell({
  children,
  hero = false,
  framed,
}: AppShellProps) {
  const showFrame = framed ?? !hero;

  return (
    <main className="relative flex min-h-dvh flex-1 flex-col items-center overflow-hidden bg-[#030712]">
      {hero ? (
        <DepthParallax>
          <HeroBackground />
        </DepthParallax>
      ) : (
        <AmbientBackground />
      )}
      <PointerGlow intense={hero} />
      {showFrame ? (
        <section className="relative z-10 my-auto w-[min(100%-2rem,36rem)] border border-slate-700/80 bg-[#0c1220]/80 px-8 py-12 text-center shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-md sm:px-10">
          {children}
        </section>
      ) : (
        <section className="relative z-10 flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-16 sm:px-10 lg:px-16">
          {children}
        </section>
      )}
    </main>
  );
}
