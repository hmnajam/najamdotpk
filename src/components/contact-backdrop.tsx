export default function ContactBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#040307]"
    >
      {/* Vibrant magenta-violet right-side atmospheric glow matching reference */}
      <div
        style={{
          background:
            "radial-gradient(ellipse 46% 95% at 100% 62%, rgba(217, 36, 168, 0.88) 0%, rgba(154, 34, 152, 0.52) 34%, rgba(64, 14, 78, 0.24) 62%, rgba(4, 3, 7, 0) 86%)",
        }}
        className="absolute inset-0"
      />

      {/* Secondary soft lower-center dark violet shadow depth */}
      <div
        style={{
          background:
            "radial-gradient(ellipse 52% 60% at 56% 100%, rgba(126, 34, 206, 0.26) 0%, rgba(4, 3, 7, 0) 74%)",
        }}
        className="absolute inset-0"
      />

      {/* Subtle architectural vertical fluted-glass ribs visible across bottom & right */}
      <div
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(255,255,255,0) 0px, rgba(255,255,255,0.055) 22px, rgba(0,0,0,0.42) 36px, rgba(255,255,255,0) 48px)",
          maskImage:
            "linear-gradient(155deg, transparent 18%, rgba(0,0,0,0.45) 52%, black 88%)",
          WebkitMaskImage:
            "linear-gradient(155deg, transparent 18%, rgba(0,0,0,0.45) 52%, black 88%)",
        }}
        className="absolute inset-0"
      />
    </div>
  );
}
