/** @type {import('next').NextConfig} */
const nextConfig = {
  // Disable output file tracing to avoid EPERM errors on Windows
  outputFileTracing: false,
  // Improve Windows performance
  poweredByHeader: false,
};

export default nextConfig;
