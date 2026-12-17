import type { CSSProperties } from "react";
import { assetUrl } from "@/lib/assets";

export function PixelBackdrop() {
  const backdropStyle = {
    "--panorama-clouds": `url("${assetUrl("/images/pixel-panorama-clouds.svg")}")`,
    "--panorama-twinkle": `url("${assetUrl("/images/pixel-panorama-twinkle.svg")}")`,
    "--panorama-far": `url("${assetUrl("/images/pixel-panorama-far.svg")}")`,
    "--panorama-near": `url("${assetUrl("/images/pixel-panorama-near.svg")}")`,
    "--panorama-beacons": `url("${assetUrl("/images/pixel-panorama-beacons.svg")}")`,
    "--panorama-train": `url("${assetUrl("/images/pixel-panorama-train.svg")}")`,
  } as CSSProperties;

  return (
    <div className="site-pixel-backdrop" aria-hidden="true" style={backdropStyle}>
      <div className="panorama-layer panorama-clouds" />
      <div className="panorama-layer panorama-far" />
      <div className="panorama-layer panorama-near" />
    </div>
  );
}
