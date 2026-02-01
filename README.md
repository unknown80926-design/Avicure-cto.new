# Doctor Appointment Booking System

A comprehensive monorepo-based application for managing doctor appointments, built with modern web technologies.

## 📋 Project Overview

This application provides a complete solution for booking and managing doctor appointments. It includes features for patients to book appointments, doctors to manage their schedules, and administrators to oversee the entire system.

## 🚀 Tech Stack

### Frontend
- **React** - UI library for building interactive user interfaces
- **TypeScript** - Type-safe JavaScript
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Firebase Authentication** - User authentication and authorization

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web application framework
- **TypeScript** - Type-safe JavaScript
- **Firebase Admin SDK** - Backend Firebase integration
- **Firestore** - NoSQL cloud database

### Shared
- **TypeScript** - Shared types and interfaces
- **Utility functions** - Common helpers and constants

## 📁 Folder Structure

```
doctor-appointment-booking/
├── frontend/              # React frontend application
│   ├── src/              # Source code
│   ├── public/           # Static assets
│   └── package.json      # Frontend dependencies
│
├── backend/              # Express backend server
│   ├── src/              # Source code
│   └── package.json      # Backend dependencies
│
├── shared/               # Shared code between frontend and backend
│   ├── types/            # TypeScript type definitions
│   ├── utils/            # Utility functions
│   ├── constants/        # Shared constants
│   └── package.json      # Shared dependencies
│
├── config/               # Configuration files
│   ├── firebase/         # Firebase configuration
│   └── environments/     # Environment-specific configs
│
├── docs/                 # Documentation
│   ├── ARCHITECTURE.md   # System architecture
│   ├── DATABASE_SCHEMA.md # Database schema documentation
│   └── API_ENDPOINTS.md  # API documentation
│
├── package.json          # Root package.json with workspaces
├── .gitignore           # Git ignore rules
├── .editorconfig        # Editor configuration
├── LICENSE              # Project license
└── README.md            # This file
```

## 🛠️ Development Setup

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- Firebase account (for authentication and database)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd doctor-appointment-booking
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   This will install dependencies for all workspaces (frontend, backend, and shared).

3. **Set up environment variables**
   
   Copy the `.env.example` files and configure them:
   
   ```bash
   # Backend
   cp backend/.env.example backend/.env
   
   # Frontend
   cp frontend/.env.example frontend/.env
   ```
   
   Edit the `.env` files with your Firebase credentials and other configuration.

4. **Configure Firebase**
   
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication and Firestore
   - Download your Firebase configuration files
   - Place the configuration in the `config/firebase/` directory

## 🚀 Quick Start

### Development Mode

Run both frontend and backend concurrently:
```bash
npm run dev
```

Or run them separately:

```bash
# Backend only
npm run dev:backend

# Frontend only
npm run dev:frontend
```

### Build for Production

Build all workspaces:
```bash
npm run build
```

Or build individually:
```bash
# Backend only
npm run build:backend

# Frontend only
npm run build:frontend
```

### Testing

Run tests for all workspaces:
```bash
npm test
```

Or test individually:
```bash
# Backend tests
npm run test:backend

# Frontend tests
npm run test:frontend
```

### Linting

Run linters across all workspaces:
```bash
npm run lint
```

## 📚 Documentation

- [Architecture Overview](./docs/ARCHITECTURE.md)
- [Database Schema](./docs/DATABASE_SCHEMA.md)
- [API Endpoints](./docs/API_ENDPOINTS.md)
- [Contributing Guidelines](./CONTRIBUTING.md)

## 🤝 Contributing

Please read [CONTRIBUTING.md](./CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

## 🔐 Security

For security concerns, please review our security policy and report vulnerabilities responsibly.

## 📞 Support

For support, please open an issue in the GitHub repository or contact the development team.

## 🗺️ Roadmap

- [ ] User authentication and authorization
- [ ] Doctor profile management
- [ ] Appointment booking system
- [ ] Real-time notifications
- [ ] Admin dashboard
- [ ] Payment integration
- [ ] Mobile application

## 👥 Authors

- Development Team

## 🙏 Acknowledgments

- Firebase for backend services
- React community for excellent tooling
- All contributors who help improve this project
