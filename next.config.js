/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['localhost'],
    unoptimized: true,

  },
  reactStrictMode: true,
  swcMinify: true,
  output: 'export',
}

module.exports = nextConfig
