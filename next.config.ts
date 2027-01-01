import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function nextConfig(phase: string): NextConfig {
  if (phase === PHASE_DEVELOPMENT_SERVER) {
    // `*.dev.ts` routes stand in for the Worker during local development.
    return { pageExtensions: ["tsx", "ts", "dev.ts"] };
  }
  return { output: "export" };
}
