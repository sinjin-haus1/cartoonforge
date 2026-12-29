/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['res.cloudinary.com', 'cdn.leonardo.ai', 'openai.com'],
  },
};

module.exports = nextConfig;
