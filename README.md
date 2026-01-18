# Scic Next Project

A simple, production-safe Next.js 15/16 application using the App Router, deployed on Vercel without errors, using JavaScript only.

## Project Description

This is a full-stack Next.js application with mock authentication, item management, and responsive UI. The application demonstrates best practices for Next.js development with the App Router, including server-side rendering, API routes, and middleware protection.

## Tech Stack

- Framework: Next.js 15/16 (App Router)
- Language: JavaScript only (.js, .jsx)
- Styling: Tailwind CSS
- Backend: Express.js + JSON data
- Authentication: Mock authentication with cookies
- Deployment Target: Vercel

## Setup Instructions

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) with your browser

## Route List

- `/` - Landing page with 7 content sections
- `/login` - Authentication page
- `/items` - Public item listing page
- `/items/[id]` - Individual item detail page
- `/add-item` - Protected page for adding new items

## Feature List

- Responsive navigation with login/logout functionality
- Mock authentication system with cookie-based sessions
- Protected routes using middleware
- Item listing with filtering and search capabilities
- Item detail pages with full information
- Form validation for adding new items
- Toast notifications for user feedback
- Mobile-responsive design

## Authentication Explanation

The application uses a mock authentication system:
- Hardcoded credentials: admin@example.com / password123
- Authentication state stored in cookies
- Middleware protection for sensitive routes
- Easy migration path to NextAuth.js

## API Explanation

The application includes two main API endpoints:

### Authentication API
- `POST /api/auth` - Handles login requests
- `DELETE /api/auth` - Handles logout requests

### Items API
- `GET /api/items` - Retrieves all items
- `GET /api/items?id=[id]` - Retrieves a single item by ID
- `POST /api/items` - Creates a new item (requires authentication)

## Environment Variables

- `NEXT_PUBLIC_BASE_URL` - Base URL for API calls (defaults to http://localhost:3000)

## Deployment

The application is designed for deployment on Vercel:
- All API routes are located in `/app/api/*`
- Uses App Router for optimal Vercel compatibility
- No filesystem writes that would conflict with Vercel's immutable filesystem
- Properly configured for Edge Runtime compatibility

## Development Notes

- All components use JavaScript (.js/.jsx) - no TypeScript
- Data is stored in memory (simulating a database)
- Middleware protects sensitive routes
- Client components use "use client" directive where needed
- Server components are used for data fetching where possible