/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  output: 'standalone',
  compress: true,
  allowedDevOrigins: ['*.replit.dev', '*.repl.co', '*.spock.replit.dev'],
}

export default nextConfig
