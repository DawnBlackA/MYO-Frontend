/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { isServer }) => {
    if (isServer) {
      // 在服务器端忽略这些浏览器专用的包
      config.externals.push({
        '@walletconnect/core': 'commonjs @walletconnect/core',
        '@walletconnect/sign-client': 'commonjs @walletconnect/sign-client',
        '@walletconnect/universal-provider': 'commonjs @walletconnect/universal-provider',
      });
    }
    
    // 忽略 pino-pretty（仅用于开发）
    config.resolve.alias = {
      ...config.resolve.alias,
      'pino-pretty': false,
    };

    return config;
  },
};

module.exports = nextConfig;
