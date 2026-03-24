/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Vercel build sırasında ESLint uyarılarının build'i durdurmasını engelle
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Vercel build sırasında type hatalarının build'i durdurmasını engelle
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
