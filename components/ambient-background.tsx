const sparks = [
  { left: "10%", top: "22%", delay: "0s", duration: "6.5s" },
  { left: "22%", top: "72%", delay: "1.2s", duration: "7.4s" },
  { left: "38%", top: "16%", delay: "0.4s", duration: "8s" },
  { left: "58%", top: "78%", delay: "2s", duration: "6.8s" },
  { left: "74%", top: "28%", delay: "0.8s", duration: "7.1s" },
  { left: "86%", top: "62%", delay: "1.6s", duration: "8.4s" },
  { left: "48%", top: "48%", delay: "2.4s", duration: "9s" },
  { left: "68%", top: "12%", delay: "3s", duration: "7.6s" },
];

export default function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.24),transparent_55%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.06)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]" />

      <div className="ms-orb absolute -left-24 -top-16 size-80 rounded-full bg-blue-600/25 blur-3xl" />
      <div className="ms-orb-alt absolute -right-16 top-1/4 size-96 rounded-full bg-sky-500/15 blur-3xl" />
      <div className="ms-orb absolute -bottom-24 left-1/3 size-72 rounded-full bg-indigo-500/20 blur-3xl" />

      {sparks.map((spark) => (
        <span
          key={`${spark.left}-${spark.top}`}
          className="absolute size-1 rounded-full bg-blue-200"
          style={{
            left: spark.left,
            top: spark.top,
            animation: `ms-drift ${spark.duration} ease-in-out ${spark.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
}
