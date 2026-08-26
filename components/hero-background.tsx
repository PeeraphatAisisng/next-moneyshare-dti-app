const farStars = [
  { left: "8%", top: "10%", size: 1, delay: "0s", duration: "4.2s" },
  { left: "16%", top: "22%", size: 1, delay: "1.1s", duration: "5s" },
  { left: "28%", top: "8%", size: 1, delay: "0.4s", duration: "3.8s" },
  { left: "41%", top: "16%", size: 1, delay: "2s", duration: "4.6s" },
  { left: "55%", top: "7%", size: 1, delay: "0.7s", duration: "3.4s" },
  { left: "67%", top: "19%", size: 1, delay: "1.6s", duration: "5.2s" },
  { left: "79%", top: "11%", size: 1, delay: "0.2s", duration: "4s" },
  { left: "91%", top: "24%", size: 1, delay: "2.4s", duration: "3.6s" },
  { left: "12%", top: "36%", size: 1, delay: "1.3s", duration: "4.8s" },
  { left: "88%", top: "38%", size: 1, delay: "0.9s", duration: "4.1s" },
];

const midStars = [
  { left: "11%", top: "18%", size: 2, delay: "0.3s", duration: "3.2s" },
  { left: "33%", top: "12%", size: 2, delay: "1.4s", duration: "3.9s" },
  { left: "48%", top: "26%", size: 2, delay: "0.6s", duration: "4.4s" },
  { left: "62%", top: "9%", size: 2, delay: "2.1s", duration: "3.5s" },
  { left: "74%", top: "28%", size: 2, delay: "1s", duration: "4.7s" },
  { left: "86%", top: "14%", size: 2, delay: "0.5s", duration: "3.7s" },
];

const nearDust = [
  { left: "18%", top: "58%", size: 6 },
  { left: "72%", top: "48%", size: 8 },
  { left: "40%", top: "70%", size: 5 },
  { left: "84%", top: "64%", size: 7 },
];

export default function HeroBackground() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden bg-[#020617]">
      <div className="ms-layer-far absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(1000px_520px_at_50%_-8%,rgba(29,78,216,0.42),transparent_62%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(720px_420px_at_12%_18%,rgba(14,165,233,0.16),transparent_58%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(680px_400px_at_88%_12%,rgba(79,70,229,0.22),transparent_60%)]" />
        <div className="ms-aurora absolute -left-1/4 -top-1/4 h-[70%] w-[70%] rounded-full bg-[conic-gradient(from_120deg,transparent,rgba(56,189,248,0.22),transparent,rgba(99,102,241,0.28),transparent)] blur-3xl" />
        {farStars.map((star) => (
          <span
            key={`far-${star.left}`}
            className="absolute rounded-full bg-slate-300"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              animation: `ms-twinkle ${star.duration} ease-in-out ${star.delay} infinite`,
            }}
          />
        ))}
      </div>

      <div className="ms-layer-mid absolute inset-0">
        <div className="ms-beam absolute left-[-8%] top-[-18%] h-[130%] w-[24%] bg-gradient-to-b from-blue-400/18 via-sky-300/6 to-transparent blur-2xl" />
        <div className="ms-beam absolute right-[6%] top-[-24%] h-[130%] w-[16%] bg-gradient-to-b from-indigo-400/16 via-blue-500/5 to-transparent blur-2xl [animation-delay:-4s]" />

        <div className="absolute left-[28%] top-[40%] size-0">
          <div
            className="ms-ring absolute size-[26rem] sm:size-[32rem]"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0 68%, rgba(147,197,253,0.55), transparent 82%)",
              WebkitMask:
                "radial-gradient(circle, transparent 61%, black 62%, black 63.5%, transparent 64.5%)",
              mask: "radial-gradient(circle, transparent 61%, black 62%, black 63.5%, transparent 64.5%)",
            }}
          />
        </div>
        <div className="absolute left-[74%] top-[46%] size-0">
          <div
            className="ms-ring-rev absolute size-[18rem] sm:size-[22rem]"
            style={{
              background:
                "conic-gradient(from 180deg, transparent 0 72%, rgba(56,189,248,0.4), transparent 86%)",
              WebkitMask:
                "radial-gradient(circle, transparent 61%, black 62%, black 63.5%, transparent 64.5%)",
              mask: "radial-gradient(circle, transparent 61%, black 62%, black 63.5%, transparent 64.5%)",
            }}
          />
        </div>

        {midStars.map((star) => (
          <span
            key={`mid-${star.left}`}
            className="absolute rounded-full bg-sky-100 shadow-[0_0_8px_#93c5fd]"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              animation: `ms-twinkle ${star.duration} ease-in-out ${star.delay} infinite`,
            }}
          />
        ))}

        <span className="ms-shoot left-[8%] top-[16%]" />
        <span className="ms-shoot left-[48%] top-[10%] [animation-delay:1.4s] [animation-duration:4.4s]" />
        <span className="ms-shoot left-[70%] top-[22%] [animation-delay:2.6s] [animation-duration:3.2s]" />
      </div>

      <div className="ms-floor absolute inset-x-[-30%] bottom-[-8%] h-[58%]">
        <div className="ms-floor-grid absolute inset-0" />
        <div className="absolute inset-x-0 top-[18%] h-px bg-gradient-to-r from-transparent via-blue-300/80 to-transparent" />
        <div className="ms-horizon absolute inset-x-0 top-[4%] h-28 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.38),transparent_70%)]" />
      </div>

      <div className="ms-fog absolute inset-x-0 top-[42%] h-24 bg-gradient-to-b from-transparent via-slate-950/40 to-transparent" />
      <div className="ms-fog absolute inset-x-0 bottom-24 h-32 bg-gradient-to-t from-[#020617] via-blue-950/35 to-transparent [animation-delay:-3s]" />

      <div className="ms-layer-near absolute inset-0">
        <div className="ms-orb absolute left-[6%] top-[20%] size-40 rounded-full bg-blue-500/18 blur-2xl" />
        <div className="ms-orb-alt absolute right-[4%] top-[28%] size-52 rounded-full bg-sky-400/12 blur-3xl" />
        <div className="ms-orb absolute left-[30%] bottom-[18%] size-28 rounded-full bg-indigo-400/16 blur-xl" />
        {nearDust.map((dust) => (
          <span
            key={`near-${dust.left}`}
            className="ms-drift-soft absolute rounded-full bg-blue-200/40 blur-[2px]"
            style={{
              left: dust.left,
              top: dust.top,
              width: dust.size,
              height: dust.size,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_18%,rgba(2,6,23,0.62)_100%)]" />
    </div>
  );
}
