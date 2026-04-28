# User Management UI

An Angular application for managing users with full CRUD (Create, Read, Update, Delete) functionality.

## Features

- **Create User**: Add new users with name, email, and optional notes
- **View Users**: Display all users in a table format
- **Edit User**: Modify existing user information
- **Delete User**: Remove users from the system

## Tech Stack

- Angular 21
- TypeScript
- HTML/CSS
- HttpClient with Fetch API

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── user-form/       # Form for creating/editing users
│   │   └── user-list/       # Table displaying all users
│   ├── models/
│   │   └── user.model.ts    # User interface definition
│   ├── services/
│   │   └── user.service.ts  # HTTP service for user operations
│   ├── app.component.ts     # Main application component
│   └── app.config.ts        # Application configuration
├── styles.css               # Global styles
└── main.ts                  # Application entry point
```

## API Configuration

The application expects a backend API running at:
```
http://localhost:8080/api/users
```

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/users | Get all users |
| POST | /api/users | Create new user |
| PUT | /api/users/:id | Update existing user |
| DELETE | /api/users/:id | Delete user |

## User Model

```typescript
interface User {
  id?: number;
  name: string;
  email: string;
  note: string;
}
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
npm install
```

### Development Server

```bash
npm start
```

Navigate to `http://localhost:4200/`. The application will automatically reload if you change any source files.

### Build

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Server-Side Rendering

This application supports Angular SSR (Server-Side Rendering). To run the SSR server:

```bash
npm run serve:ssr:user-management-ui
```

## License

MIT

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
