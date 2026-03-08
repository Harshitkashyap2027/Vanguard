/** @type {import('next').NextConfig} */
const nextConfig = {
  // Transpile Three.js packages
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],
  webpack: (config) => {
    // Allow importing glsl files if needed
    config.externals = config.externals || [];
    return config;
  },
};

export default nextConfig;
