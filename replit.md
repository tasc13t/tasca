# Media Download Gallery

## Overview

This is a media download gallery application built as a full-stack web application. The system provides users with a visual gallery interface to browse, view, and download various media files (images, videos). Each media item tracks view counts, which increment when users download files. The application also features a **site-wide visitor counter** that tracks total website visits. The gallery displays **15 real media files** (14 JPEG images and 1 MP4 video) from the `/client/public/media` folder. The application features a responsive card-based layout that adapts across desktop, tablet, and mobile devices.

The application uses a modern React frontend with TypeScript, Express backend, and is configured to work with PostgreSQL through Drizzle ORM, though currently implements in-memory storage for development purposes.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18 with TypeScript for type safety
- Vite as the build tool and development server
- Wouter for client-side routing (lightweight alternative to React Router)

**UI Component System:**
- shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for styling with custom design tokens
- Material Design-inspired card-based architecture
- Responsive grid system: 3-column (desktop) → 2-column (tablet) → 1-column (mobile)

**State Management:**
- TanStack Query (React Query) for server state management
- Local component state with React hooks for UI interactions
- Optimistic updates for view count incrementation

**Design System:**
- Inter font family for typography
- Consistent spacing scale using Tailwind units (2, 4, 6, 8)
- Custom color system with HSL values supporting light/dark modes
- Elevation system using subtle shadows for card depth

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript
- ESM module system throughout
- Custom middleware for request logging and JSON body parsing

**API Design:**
- RESTful API endpoints under `/api` prefix
- Media endpoints:
  - `GET /api/media` - List all media items
  - `GET /api/media/:id` - Get specific media item
  - `POST /api/media/:id/view` - Increment view counter
  - `GET /api/media/:id/download` - Download media file and increment view count
- Statistics endpoints:
  - `GET /api/stats` - Get site statistics (total visits)
  - `POST /api/stats/visit` - Increment site visit counter
- Static file serving for media files from `/client/public/media`

**Data Layer:**
- Abstract storage interface (`IStorage`) for flexibility
- Current implementation: `MemStorage` (in-memory storage with seeded sample data)
- Designed for migration to database-backed storage
- Schema defined using Drizzle ORM for PostgreSQL compatibility

**Development Features:**
- Vite integration in development mode with HMR
- Request/response logging middleware
- Runtime error overlay for development
- Replit-specific plugins for enhanced development experience

### Database Schema

**Media Table Structure:**
```
media:
  - id (varchar, primary key, auto-generated UUID)
  - title (text, required)
  - description (text, optional)
  - type (text, required) - Enum-like: 'image', 'video'
  - fileUrl (text, required) - Path to media file
  - thumbnailUrl (text, optional) - Path to thumbnail image
  - views (integer, default: 0) - Download/view counter
```

**Site Statistics Table Structure:**
```
site_stats:
  - id (varchar, primary key, auto-generated UUID)
  - totalVisits (integer, default: 0) - Total website visits counter
```

**ORM Configuration:**
- Drizzle ORM with PostgreSQL dialect
- Drizzle Kit for schema management and migrations
- Zod integration for runtime validation via `drizzle-zod`
- Migration files output to `./migrations` directory

### External Dependencies

**Database:**
- Neon Database serverless PostgreSQL adapter (`@neondatabase/serverless`)
- Configured via `DATABASE_URL` environment variable
- Connection pooling handled by Neon adapter

**Authentication (Configured, Not Implemented):**
- `connect-pg-simple` for PostgreSQL session storage
- Session management ready for implementation

**UI Component Libraries:**
- Radix UI primitives (29 component packages for accessibility)
- shadcn/ui configuration with "new-york" style
- Lucide React for icons
- embla-carousel-react for potential carousel features

**Utilities:**
- class-variance-authority for component variant management
- clsx + tailwind-merge for className utilities
- date-fns for date manipulation
- cmdk for command menu interfaces

**Build Tools:**
- esbuild for production server bundling
- PostCSS with Autoprefixer for CSS processing
- TypeScript compiler for type checking (no emit)

**Development Tools:**
- tsx for running TypeScript in development
- Replit-specific plugins (cartographer, dev-banner, runtime-error-modal)
- Source map support via `@jridgewell/trace-mapping`

### Key Architectural Decisions

**Monorepo Structure:**
- Shared code in `/shared` directory (schema, types)
- Client code in `/client` directory (React app)
- Server code in `/server` directory (Express app)
- Path aliases configured for clean imports (`@/`, `@shared/`, `@assets/`)

**Storage Abstraction:**
- Interface-based storage pattern allows swapping implementations
- Current in-memory storage seeds 15 real media items on startup (14 JPEG images, 1 MP4 video)
- Site-wide visitor counter tracked in memory
- Easy migration path to PostgreSQL by implementing `IStorage` with Drizzle queries

**Media Files:**
- 15 real media files stored in `/client/public/media/`:
  - 14 images: `Imagens (1).jpeg` through `Imagens (14).jpeg`
  - 1 video: `Imagens (1).mp4`
- All files served statically via Express
- Images used as both content and thumbnails
- Video uses first image as thumbnail

**Static Asset Strategy:**
- Media files served directly by Express from `/client/public/media`
- Separate route (`/media`) prevents conflicts with API or SPA routes
- Files referenced by relative URLs in database

**Type Safety:**
- End-to-end TypeScript with strict mode enabled
- Shared schema types between frontend and backend
- Zod schemas for runtime validation of API inputs

**Development vs Production:**
- Vite dev server with HMR in development
- Static build output to `dist/public` for production
- Server bundled separately to `dist/index.js`
- Environment-based configuration (`NODE_ENV`)