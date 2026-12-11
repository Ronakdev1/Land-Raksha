import logoMark from "@/assets/logo-roof-check.png";

export function LogoMark({ className = "h-10 w-48 sm:w-56" }: { className?: string }) {
  return <img src={logoMark} alt="Land Raksha" className={`object-contain ${className}`} />;
}
