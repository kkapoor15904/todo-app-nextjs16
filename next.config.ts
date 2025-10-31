import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    /* config options here */
    cacheComponents: true,
    typedRoutes: true,
    reactCompiler: true,
    logging: { fetches: { fullUrl: true } },
};

export default nextConfig;
