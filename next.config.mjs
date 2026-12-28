/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Les logos et avatars sont des SVG locaux, servis tels quels.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
