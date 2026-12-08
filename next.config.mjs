/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        // Truncated inbound link seen as a 404 in Search Console.
        source: '/blog/what-is-a-vce-fil',
        destination: '/blog/what-is-a-vce-file-how-to-open-it',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/sitemap.xml',
        destination: '/api/sitemap',
      },
    ];
  },
};

export default nextConfig;

