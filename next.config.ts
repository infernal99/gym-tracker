import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Keep a screen you've just visited in the client cache for 30s, so
    // hopping back to it (tab → tab → back) is instant instead of another
    // server round trip. Saving anything (server actions revalidate) still
    // clears it, so what you see stays correct.
    staleTimes: {
      dynamic: 30,
    },
  },
};

export default nextConfig;
