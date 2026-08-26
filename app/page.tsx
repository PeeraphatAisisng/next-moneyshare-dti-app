import Image from "next/image";
import Link from "next/link";
import money from "@/assets/images/money.png";

export default function Page() {
  return (
    <main className="relative flex min-h-full flex-1 flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-pink-100 via-white to-sky-200 px-6 py-12">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-pink-300/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-28 -right-16 size-80 rounded-full bg-sky-300/50 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 size-64 -translate-x-1/2 rounded-full bg-fuchsia-200/30 blur-3xl"
      />

      <section className="relative z-10 flex w-full max-w-lg flex-col items-center rounded-[2rem] border border-white/70 bg-white/70 px-8 py-12 text-center shadow-[0_20px_60px_rgba(236,72,153,0.18)] backdrop-blur-md">
        <div className="mb-6 flex size-44 items-center justify-center rounded-full bg-gradient-to-br from-pink-200 to-sky-200 p-3 shadow-inner">
          <Image
            src={money}
            alt="Money Share"
            width={160}
            height={160}
            className="rounded-full object-cover"
            preload
          />
        </div>

        <p className="text-base font-medium tracking-wide text-pink-500">
          เว็บคำนวณเงินที่จะหารกัน
        </p>
        <h1 className="mt-2 bg-gradient-to-r from-pink-500 via-fuchsia-500 to-sky-500 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl">
          Money Share App
        </h1>

        <Link
          href="/moneyshare"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-pink-500 to-sky-500 px-8 py-3 text-base font-semibold text-white shadow-lg shadow-pink-300/50 transition hover:scale-105 hover:shadow-sky-300/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-400"
        >
          เริ่มคำนวณ
        </Link>
      </section>
    </main>
  );
}
