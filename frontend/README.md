# Frontend - Doctor Appointment Booking System

React-based frontend application for the doctor appointment booking system.

## Technology Stack

- React
- TypeScript
- React Router
- Tailwind CSS
- Firebase Authentication
- Axios (API client)

## Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0

### Installation

From the root directory:
```bash
npm install
```

Or from this directory:
```bash
npm install
```

### Development

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Building for Production

```bash
npm run build
```

### Testing

```bash
npm test
```

## Project Structure

```
frontend/
├── public/              # Static files
├── src/
│   ├── assets/         # Images, fonts, etc.
│   ├── components/     # Reusable components
│   ├── pages/          # Page components
│   ├── hooks/          # Custom React hooks
│   ├── contexts/       # React contexts
│   ├── services/       # API services
│   ├── utils/          # Utility functions
│   ├── types/          # TypeScript types
│   ├── config/         # Configuration files
│   ├── App.tsx         # Main App component
│   └── index.tsx       # Entry point
└── package.json
```

## Features

- User authentication and authorization
- Doctor search and filtering
- Appointment booking
- User profile management
- Appointment history
- Real-time notifications
- Responsive design

## Environment Variables

Copy `.env.example` to `.env` and configure:

- Firebase configuration
- API endpoint
- Feature flags

## Contributing

Please read the [CONTRIBUTING.md](../CONTRIBUTING.md) file for guidelines.
