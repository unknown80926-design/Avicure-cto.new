module.exports = {
  env: 'staging',
  api: {
    port: process.env.PORT || 5000,
    baseUrl: process.env.API_BASE_URL || 'https://api-staging.doctorappointment.com',
    apiVersion: 'v1',
  },
  frontend: {
    url: process.env.FRONTEND_URL || 'https://staging.doctorappointment.com',
  },
  cors: {
    origin: process.env.CORS_ORIGIN || 'https://staging.doctorappointment.com',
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
