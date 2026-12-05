import type { MetadataRoute } from "next";

/** Lets students "Add to Home screen": the app then opens full screen from its own icon, like a native app. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SpeakEasy English",
    short_name: "SpeakEasy",
    description: "Easy English learning: daily lessons and live classes.",
    id: "/learn",
    start_url: "/learn",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#ffffff",
    theme_color: "#1f7249",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
