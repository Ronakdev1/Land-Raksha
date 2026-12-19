import logoAsset from "@/assets/land-raksha-shield.png.asset.json";

export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <span role="img" aria-label="LAND RAKSHA" className={`inline-flex shrink-0 items-center align-middle ${className}`}>
      <img src={logoAsset.url} alt="" aria-hidden="true" width="1002" height="342" className="h-auto w-[180px] shrink-0 object-contain sm:w-[240px]" />
    </span>
  );
}
