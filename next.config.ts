import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Tanggal build ditanam ke bundle agar teks tanggal di HTML dan di browser cocok saat hydrate.
  env: { NEXT_PUBLIC_BUILD_TIME: new Date().toISOString() },
};

export default nextConfig;
