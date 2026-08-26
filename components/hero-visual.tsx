import Image from "next/image";
import money from "@/assets/images/money.png";

export default function HeroVisual() {
  return (
    <div className="ms-pop relative flex size-56 items-center justify-center sm:size-72 lg:size-80">
      <div className="ms-halo absolute inset-6 rounded-full bg-blue-500/40 blur-3xl" />
      <div className="ms-orbit absolute inset-2 rounded-full border border-blue-400/20">
        <span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 rounded-full bg-sky-200 shadow-[0_0_12px_#93c5fd]" />
      </div>
      <div className="ms-orbit-slow absolute inset-7 rounded-full border border-dashed border-blue-400/15">
        <span className="absolute bottom-3 left-4 size-1.5 rounded-full bg-blue-300 shadow-[0_0_10px_#60a5fa]" />
      </div>
      <div className="ms-float-tilt relative">
        <Image
          src={money}
          alt="Money Share"
          width={280}
          height={280}
          className="size-44 object-contain sm:size-56 lg:size-64"
          preload
        />
      </div>
    </div>
  );
}
