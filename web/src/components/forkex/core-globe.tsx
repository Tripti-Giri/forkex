"use client"

import type { COBEOptions } from "cobe"

import { Globe } from "@/components/ui/globe"

const AMBER: COBEOptions = {
  width: 800,
  height: 800,
  onRender: () => {},
  devicePixelRatio: 2,
  phi: 0,
  theta: 0.25,
  dark: 1,
  diffuse: 1.2,
  mapSamples: 16000,
  mapBrightness: 9,
  baseColor: [0.3, 0.3, 0.33],
  markerColor: [0.22, 0.74, 0.97],
  glowColor: [0.22, 0.28, 0.38],
  markers: [
    { location: [19.076, 72.8777], size: 0.09 },
    { location: [12.9716, 77.5946], size: 0.08 },
    { location: [28.6139, 77.209], size: 0.07 },
    { location: [1.3521, 103.8198], size: 0.06 },
    { location: [51.5072, -0.1276], size: 0.06 },
    { location: [40.7128, -74.006], size: 0.07 },
    { location: [37.7749, -122.4194], size: 0.06 },
    { location: [52.52, 13.405], size: 0.05 },
    { location: [-33.8688, 151.2093], size: 0.05 },
  ],
}

export function CoreGlobe({ className }: { className?: string }) {
  return <Globe className={className} config={AMBER} />
}
