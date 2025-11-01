# Minecraft Server Management Panel

## Overview

A professional web-based Minecraft server management panel built as a full-stack application. The system provides real-time server monitoring, file management, player administration, and console access through a modern, gaming-focused interface. The application uses a client-server architecture with WebSocket support for real-time updates and features a Progressive Web App (PWA) implementation for offline capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing (replacing React Router)
- TanStack Query (React Query) for server state management and caching

**UI Component System**
- Shadcn/ui component library built on Radix UI primitives
- Tailwind CSS with custom design tokens for styling
- CSS variables for theme customization (light/dark mode support)
- "New York" style variant with custom border radius and spacing system
- Design system inspired by modern developer platforms (Vercel, Railway) combined with gaming aesthetics

**State Management Strategy**
- React Query for all server-side state with aggressive caching (`staleTime: Infinity`)
- Local component state with React hooks for UI-only state
- WebSocket event listeners trigger query invalidation for real-time updates
- No global state management library (Redux/Zustand) - keeps complexity low

**Real-time Communication**
- Socket.IO client for bidirectional WebSocket communication
- Singleton pattern for socket instance management
- Event-driven architecture for console updates, file changes, server status, and resource metrics

### Backend Architecture

**Server Framework**
- Express.js as the HTTP server foundation
- Node.js with ES modules (type: "module")
- HTTP server wrapped with Socket.IO for WebSocket support
- Custom middleware for request logging and JSON body parsing with raw body preservation

**Data Storage**
- In-memory storage implementation (`MemStorage` class) for current state
- Drizzle ORM configured for PostgreSQL (schema defined but database integration pending)
- Storage abstraction layer (`IStorage` interface) allows swapping persistence mechanisms
- User authentication schema prepared but not yet implemented

**Process Management**
- Child process spawning for Minecraft server instances
- Direct control over server lifecycle (start, stop, restart)
- Console output streaming through WebSocket events
- System information collection using `systeminformation` library for resource monitoring

**API Design Pattern**
- RESTful endpoints for CRUD operations
- WebSocket events for real-time bidirectional communication
- Consistent error handling with HTTP status codes
- JSON response format with request logging middleware

### Data Flow Architecture

**Client → Server**
- HTTP requests for data fetching and mutations
- WebSocket events for commands (console input, server control)
- File uploads handled through Multer middleware

**Server → Client**
- HTTP responses with JSON payloads
- WebSocket broadcasts for state changes (status updates, console logs, file modifications)
- Event-driven invalidation triggers client-side cache refresh

### File Structure

**Monorepo Organization**
- `/client` - React frontend application
- `/server` - Express backend server
- `/shared` - TypeScript types and schemas shared between frontend/backend
- `/public` - Static assets and PWA manifest

**Path Aliases**
- `@/` - Client source directory
- `@shared/` - Shared types and schemas
- `@assets/` - Attached assets directory

### Development & Build Pipeline

**Development Mode**
- Vite dev server with HMR (Hot Module Replacement)
- Express server with middleware mode Vite integration
- TypeScript compilation with `tsx` for server-side execution
- Replit-specific plugins for development banners and cartographer integration

**Production Build**
- Vite builds client assets to `dist/public`
- esbuild bundles server code to `dist/index.js`
- ESM format output with external package dependencies
- Separate build steps for client and server code

## External Dependencies

### Core Dependencies

**Database & ORM**
- `drizzle-orm` - TypeScript ORM for database operations
- `@neondatabase/serverless` - Serverless PostgreSQL driver (Neon Database)
- `connect-pg-simple` - PostgreSQL session store for Express sessions
- PostgreSQL configured but database provisioning required (via `DATABASE_URL` environment variable)

**UI Component Libraries**
- Extensive Radix UI primitives (@radix-ui/react-*) for accessible, unstyled components
- `shadcn/ui` design system configuration
- `lucide-react` for icon components
- `cmdk` for command palette functionality

**Styling & Design**
- `tailwindcss` with PostCSS processing
- `class-variance-authority` for component variant management
- `clsx` and `tailwind-merge` for conditional class composition

**Real-time Communication**
- `socket.io` (server) and `socket.io-client` for WebSocket connections
- Bidirectional event system for live updates

**Form Management**
- `react-hook-form` for form state and validation
- `@hookform/resolvers` for validation schema integration
- `zod` for runtime type validation (used with Drizzle schemas)

**Development Tools**
- `@replit/vite-plugin-runtime-error-modal` - Runtime error overlay
- `@replit/vite-plugin-cartographer` - Development tooling
- `@replit/vite-plugin-dev-banner` - Development mode indicator

**System Monitoring**
- `systeminformation` - Cross-platform system and hardware information library
- Used for CPU, RAM, disk, and network statistics

**File Upload**
- `multer` - Multipart form data handling for file uploads
- Configured with local disk storage

**Utilities**
- `date-fns` - Date manipulation and formatting
- `nanoid` - Unique ID generation
- `@jridgewell/trace-mapping` - Source map support

### Third-party Service Integrations

**Font Loading**
- Google Fonts CDN for Inter (primary UI font) and JetBrains Mono (monospace/console font)
- Preconnect hints for performance optimization

**PWA Capabilities**
- Service worker ready (manifest.json configured)
- Offline-first architecture potential
- Standalone display mode for mobile/desktop installation

### Environment Requirements

**Build-time**
- Node.js with ES module support
- TypeScript compilation
- PostgreSQL database URL must be provided via `DATABASE_URL` environment variable

**Runtime**
- Process spawning capabilities for Minecraft server management
- File system access for server files and uploads
- Network ports for HTTP and WebSocket servers