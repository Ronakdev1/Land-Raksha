import logoMark from "@/assets/logo-mark.png";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return <img src={logoMark} alt="" aria-hidden="true" className={className} />;
}
