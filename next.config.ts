import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Short link for the Check-in+ demo (printed on the BFA catalog QR code).
  // Temporary (307) so the destination can change later without browsers caching it.
  async redirects() {
    return [
      {
        source: "/checkin",
        destination: "https://sharanyamvijayan-main.github.io/check-in-plus/demo/",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
