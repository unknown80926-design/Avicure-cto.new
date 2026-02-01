# Backend - Doctor Appointment Booking System

Express-based backend server for the doctor appointment booking system.

## Technology Stack

- Node.js
- Express
- TypeScript
- Firebase Admin SDK
- Firestore
- JWT Authentication

## Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- Firebase project with Firestore enabled

### Installation

From the root directory:
```bash
npm install
```

Or from this directory:
```bash
npm install
```

### Configuration

1. Copy `.env.example` to `.env`
2. Configure environment variables
3. Add Firebase service account key to `../config/firebase/serviceAccountKey.json`

### Development

```bash
npm run dev
```

The API will be available at `http://localhost:5000`

### Building for Production

```bash
npm run build
```

### Running in Production

```bash
npm start
```

### Testing

```bash
npm test
```

## Project Structure

```
backend/
├── src/
│   ├── config/         # Configuration files
│   ├── controllers/    # Route controllers
│   ├── middleware/     # Express middleware
│   ├── models/         # Data models
│   ├── routes/         # API routes
│   ├── services/       # Business logic
│   ├── utils/          # Utility functions
│   ├── validators/     # Input validation
│   ├── types/          # TypeScript types
│   ├── app.ts          # Express app setup
│   └── index.ts        # Entry point
└── package.json
```

## API Endpoints

See [API_ENDPOINTS.md](../docs/API_ENDPOINTS.md) for detailed API documentation.

## Authentication

The API uses Firebase Authentication with custom claims for role-based access control.

## Database

Firestore is used as the primary database. See [DATABASE_SCHEMA.md](../docs/DATABASE_SCHEMA.md) for schema details.

## Error Handling

All errors are handled consistently using custom error classes and middleware.

## Logging

Winston is used for structured logging with different log levels per environment.

## Security

- CORS configured for allowed origins
- Rate limiting enabled
- Input validation on all endpoints
- Firebase Authentication required for protected routes
- Role-based access control

## Contributing

Please read the [CONTRIBUTING.md](../CONTRIBUTING.md) file for guidelines.
