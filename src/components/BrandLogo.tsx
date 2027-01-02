import logo from "@/assets/logo.png";

export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div
        className="absolute inset-[16%] rounded-full opacity-[0.22] blur-3xl"
        style={{ backgroundImage: "var(--gradient-brand)" }}
        aria-hidden="true"
      />
      <img
        src={logo}
        alt="DRMC Youth Club official logo"
        className="relative w-full object-contain drop-shadow-[0_16px_40px_oklch(0.4_0.15_320/0.18)]"
      />
    </div>
  );
}
