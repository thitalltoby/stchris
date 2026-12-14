/* eslint-disable @next/next/no-img-element */
/** The St. Chris Global logo (transparent PNGs, December 2026 set). `reversed` is for dark backgrounds; `emblem` shows the mark alone. */
export function Logo({ reversed = false, emblem = false, height = 40, className = '' }: { reversed?: boolean; emblem?: boolean; height?: number; className?: string }) {
  const src = emblem ? '/brand/emblem.png' : reversed ? '/brand/logo-reversed.png' : '/brand/logo.png';
  const ratio = emblem ? 1 : 1200 / 290;
  return (
    <img src={src} alt="St. Chris Global Limited" width={Math.round(height * ratio)} height={height} className={className} style={{ height, width: 'auto' }} />
  );
}
