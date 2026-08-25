import type { Metadata } from "next";
import WattVisionClient from "./wattvision-client";

export const instant = false;

export const metadata: Metadata = {
  title: "WattVision - Monitoreo Eléctrico",
  description: "Sistema de monitoreo eléctrico en tiempo real",
};

export default function WattVisionPage() {
  return (
    <div className="min-h-screen bg-[#121212] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <WattVisionClient />
      </div>
    </div>
  );
}
