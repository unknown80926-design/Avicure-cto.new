# Shared - Doctor Appointment Booking System

Shared utilities, types, and constants used across frontend and backend.

## Purpose

This package contains code that is shared between the frontend and backend to ensure consistency and reduce duplication.

## Contents

### Types

TypeScript type definitions and interfaces shared between frontend and backend:

- User types
- Doctor types
- Appointment types
- API request/response types
- Common enums

### Constants

Shared constants:

- Appointment statuses
- User roles
- Time slots
- Validation rules
- Error codes

### Utilities

Common utility functions:

- Date/time helpers
- Validation helpers
- Formatting functions
- Common business logic

## Project Structure

```
shared/
├── src/
│   ├── types/          # TypeScript type definitions
│   │   ├── user.types.ts
│   │   ├── doctor.types.ts
│   │   ├── appointment.types.ts
│   │   └── index.ts
│   ├── constants/      # Shared constants
│   │   ├── roles.ts
│   │   ├── statuses.ts
│   │   └── index.ts
│   ├── utils/          # Utility functions
│   │   ├── date.utils.ts
│   │   ├── validation.utils.ts
│   │   └── index.ts
│   └── index.ts        # Main entry point
└── package.json
```

## Usage

### In Backend

```typescript
import { UserRole, AppointmentStatus } from '@doctor-appointment/shared';
import { validateEmail } from '@doctor-appointment/shared/utils';
```

### In Frontend

```typescript
import { User, Doctor, Appointment } from '@doctor-appointment/shared';
import { formatDate } from '@doctor-appointment/shared/utils';
```

## Building

```bash
npm run build
```

This will compile TypeScript to JavaScript and generate type definitions.

## Testing

```bash
npm test
```

## Contributing

When adding new shared code:

1. Ensure it's truly needed by both frontend and backend
2. Add proper TypeScript types
3. Write unit tests
4. Update this README if adding new categories

Please read the [CONTRIBUTING.md](../CONTRIBUTING.md) file for guidelines.
