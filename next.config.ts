import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ['172.168.17.178'],
};

export default {
  ...nextConfig,
  allowedDevOrigins: ['172.168.17.178'],
};
