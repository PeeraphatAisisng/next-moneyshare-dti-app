import Image from "next/image";
import Link from "next/link";
import AppShell from "@/components/app-shell";
import MoneyShareCalculator from "@/components/money-share-calculator";
import money from "@/assets/images/money.png";

export default function MoneySharePage() {
  return (
    <AppShell>
      <div className="ms-enter mx-auto mb-6">
        <div className="ms-float mx-auto flex size-24 items-center justify-center border border-blue-500/40 bg-black">
          <Image
            src={money}
            alt="Money Share"
            width={96}
            height={96}
            className="object-cover"
            preload
          />
        </div>
      </div>
      <p className="ms-enter ms-enter-delay-1 text-sm font-normal tracking-wide text-blue-300">
        หน้าคำนวณ
      </p>
      <h1 className="ms-enter ms-enter-delay-2 ms-title-shine mt-3 text-3xl font-medium tracking-tight">
        Money Share
      </h1>
      <div className="ms-line mx-auto mt-5 h-px bg-blue-500" />
      <p className="ms-enter ms-enter-delay-3 mt-5 text-sm leading-relaxed text-slate-400">
        กรอกยอดเงิน จำนวนคน และทิป แล้วระบบจะคำนวณว่าต้องจ่ายคนละเท่าไร
      </p>

      <div className="ms-enter ms-enter-delay-4">
        <MoneyShareCalculator />
      </div>

      <Link
        href="/"
        className="ms-enter ms-enter-delay-4 mt-8 inline-flex border border-slate-600 px-8 py-2.5 text-sm font-medium tracking-wide text-slate-200 transition hover:border-blue-500 hover:text-white"
      >
        กลับหน้าแรก
      </Link>
    </AppShell>
  );
}
