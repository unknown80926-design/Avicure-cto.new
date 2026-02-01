module.exports = {
  env: 'production',
  api: {
    port: process.env.PORT || 5000,
    baseUrl: process.env.API_BASE_URL || 'https://api.doctorappointment.com',
    apiVersion: 'v1',
  },
  frontend: {
    url: process.env.FRONTEND_URL || 'https://doctorappointment.com',
  },
  cors: {
    origin: process.env.CORS_ORIGIN || 'https://doctorappointment.com',
    credentials: true,
  },
  logging: {
    level: 'info',
  },
  rateLimit: {
    windowMs: 15 * 60 * 1000,
    max: 100,
  },
};
