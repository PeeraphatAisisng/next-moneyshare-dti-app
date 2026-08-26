import Link from "next/link";

export default function MoneySharePage() {
  return (
    <main className="flex min-h-full flex-1 flex-col items-center justify-center bg-gradient-to-br from-pink-100 via-white to-sky-200 px-6 py-12">
      <section className="w-full max-w-lg rounded-[2rem] border border-white/70 bg-white/70 px-8 py-12 text-center shadow-[0_20px_60px_rgba(56,189,248,0.18)] backdrop-blur-md">
        <h1 className="bg-gradient-to-r from-pink-500 to-sky-500 bg-clip-text text-3xl font-bold text-transparent">
          Money Share
        </h1>
        <p className="mt-3 text-slate-500">หน้าคำนวณเงินที่จะหารกัน</p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full border border-pink-200 bg-white px-6 py-2.5 text-sm font-semibold text-pink-500 transition hover:bg-pink-50"
        >
          กลับหน้าแรก
        </Link>
      </section>
    </main>
  );
}
