# Electro Vibe - Electronics E-commerce Platform

A modern, production-safe Next.js 15/16 application featuring an electronics e-commerce platform with responsive design, mock authentication, and comprehensive item management. The application demonstrates best practices for Next.js development with the App Router, including server-side rendering, API routes, and middleware protection.

## Project Description

Electro Vibe is a full-stack e-commerce platform specializing in electronic gadgets and tech accessories. The application features a responsive banner slider, product listings, detailed item views, user authentication, and administrative capabilities. Built with Next.js 15 and Tailwind CSS, it provides an excellent user experience for browsing and purchasing electronics.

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

- `/` - Landing page with 7 content sections and banner slider
- `/login` - Authentication page
- `/items` - Public item listing page with real product images
- `/items/[id]` - Individual item detail page with real product images
- `/add-item` - Protected page for adding new items

## Feature List

- **Responsive Banner Slider** - Auto-rotating banner with 3 promotional slides
- **Electronics-Focused Homepage** - 7 content sections tailored for e-commerce
- **Real Product Images** - Actual product photos from asset library
- **Responsive navigation** with login/logout functionality
- **Mock authentication system** with cookie-based sessions
- **Protected routes** using middleware
- **Item listing** with real product images and details
- **Item detail pages** with full information and real images
- **Form validation** for adding new items
- **Toast notifications** for user feedback
- **Mobile-responsive design**
- **Category browsing** for different electronic product types
- **Featured products** showcase
- **Deals and promotions** section
- **Trust indicators** and brand showcases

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
- `GET /api/items` - Retrieves all items with real product images
- `GET /api/items?id=[id]` - Retrieves a single item by ID with real product image
- `POST /items` - Creates a new item (requires authentication)

## Banner Slider Customization

The banner slider component (`components/BannerSlider.jsx`) uses actual product images:
- Banner 1: `https://assets.gadgetandgear.com/upload/media/iphone-17-pro_1920x570_177.png`
- Banner 2: `https://assets.gadgetandgear.com/upload/media/1920x570-j304.jpeg`
- Banner 3: `https://assets.gadgetandgear.com/upload/media/airpods-3_1920x570733.png`

You can easily update these URLs in the `banners` array in `components/BannerSlider.jsx`.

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
- Real product images are used from the asset library
- Middleware protects sensitive routes
- Client components use "use client" directive where needed
- Server components are used for data fetching where possible
- Banner slider is fully responsive with auto-rotation and manual controls