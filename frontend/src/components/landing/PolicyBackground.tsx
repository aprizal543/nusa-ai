export default function PolicyBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#07101f]">
      {/* Background image */}
      <img
        src="/images/bgnusaAI.jpg"
        alt=""
        className="absolute inset-0 h-full  w-[120%] scale-123 object-cover object-center opacity-99 -translate-x-24"
      />

      {/* Dark overlay - jangan terlalu gelap */}
      <div className="absolute inset-0 bg-[#07101f]/55" />

      {/* Top-to-bottom cinematic gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#07101f]/70 via-[#07101f]/35 to-[#07101f]/95" />

      {/* Side vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(3,7,18,0.35)_60%,rgba(3,7,18,0.9)_100%)]" />

      {/* Red and cyan glow */}
      <div className="absolute left-[10%] top-[20%] h-[520px] w-[520px] rounded-full bg-red-900/20 blur-[130px]" />
      <div className="absolute right-[8%] top-[30%] h-[520px] w-[520px] rounded-full bg-cyan-500/15 blur-[140px]" />
    </div>
  );
}