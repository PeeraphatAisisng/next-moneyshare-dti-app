import Link from "next/link";
import AppShell from "@/components/app-shell";
import HeroVisual from "@/components/hero-visual";

export default function Page() {
  return (
    <AppShell hero>
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div className="flex justify-center lg:justify-end">
          <HeroVisual />
        </div>

        <div className="text-center lg:text-left">
          <p className="ms-enter ms-enter-delay-1 text-base font-normal tracking-wide text-blue-300 sm:text-lg">
            เว็บคำนวณเงินที่จะหารกัน
          </p>
          <h1 className="mt-4 text-5xl font-medium tracking-tight sm:text-6xl lg:text-7xl">
            <span className="ms-word ms-word-1">
              <span className="ms-title-shine">Money</span>
            </span>{" "}
            <span className="ms-word ms-word-2">
              <span className="ms-title-shine">Share</span>
            </span>{" "}
            <span className="ms-word ms-word-3">
              <span className="ms-title-shine">App</span>
            </span>
          </h1>
          <div className="ms-line mx-auto mt-6 h-px bg-blue-500 lg:mx-0" />
          <p className="ms-enter ms-enter-delay-3 mx-auto mt-6 max-w-md text-base leading-relaxed text-slate-300 lg:mx-0">
            แบ่งบิลได้ชัดเจน รู้ทันทีว่าแต่ละคนต้องจ่ายเท่าไร
          </p>
          <Link
            href="/moneyshare"
            className="ms-enter ms-enter-delay-4 ms-btn-glow ms-btn-sweep mt-10 inline-flex items-center justify-center bg-blue-600 px-12 py-4 text-base font-medium tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
          >
            เริ่มคำนวณ
            <span className="ms-arrow" aria-hidden>
              →
            </span>
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
