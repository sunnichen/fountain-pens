import { createRequire } from "module";
import { withP1 } from "@pantheon-systems/p1-next-sdk/config";
const require = createRequire(import.meta.url);

export default withP1({
  reactStrictMode: true,
  experimental: {
    staleTimes: {
      dynamic: 0,
    },
  },
  transpilePackages: [
    "@pantheon-systems/p1-next-sdk",
  ],
  turbopack: {},
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      yjs: require.resolve("yjs"),
    };
    return config;
  },
});
