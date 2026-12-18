import { assetUrl } from "@/lib/assets";

export function PixelBackdrop() {
  const backdropStyle = {
    "--panorama-near": `url("${assetUrl("/images/pixel-panorama-near.svg")}")`,
  };

  return (
    <div className="site-pixel-backdrop" aria-hidden="true" style={backdropStyle}>
      <div className="panorama-layer panorama-near" />
    </div>
  );
}
