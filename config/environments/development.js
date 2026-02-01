module.exports = {
  env: 'development',
  api: {
    port: 5000,
    baseUrl: 'http://localhost:5000',
    apiVersion: 'v1',
  },
  frontend: {
    url: 'http://localhost:3000',
  },
  cors: {
    origin: 'http://localhost:3000',
    credentials: true,
  },
  logging: {
    level: 'debug',
  },
  rateLimit: {
    windowMs: 15 * 60 * 1000,
    max: 100,
  },
};
