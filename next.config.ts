import type { NextConfig } from "next";
import { getWordPressMediaBase } from "./src/lib/wordpress-media";

const media = getWordPressMediaBase();
const nextConfig: NextConfig = {
  images: {
    remotePatterns: media ? [new URL(`${media.href.replace(/\/$/, "")}/**`)] : [],
    dangerouslyAllowLocalIP: media?.hostname === "localhost" || media?.hostname === "127.0.0.1",
    maximumRedirects: 0,
  },
};

export default nextConfig;
