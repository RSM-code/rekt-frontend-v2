/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@rekt/types', '@rekt/ui', '@rekt/core', '@rekt/api'],
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
