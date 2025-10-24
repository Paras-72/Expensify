# Spendifique - Expense Management SaaS

## Overview

Spendifique is a next-generation expense management SaaS application built for modern businesses. The application provides comprehensive expense tracking, receipt scanning, analytics, and team collaboration features. It combines a marketing landing page with a full-featured expense management dashboard, offering both public-facing marketing content and authenticated user experiences.

The application is built as a full-stack TypeScript application with a React frontend and Express backend, featuring Replit authentication integration, PostgreSQL database storage via Neon, and a modern UI built with shadcn/ui components.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18+ with TypeScript, using Vite as the build tool and development server.

**Routing**: Wouter for client-side routing, providing a lightweight alternative to React Router with a minimal API surface.

**State Management**: TanStack Query (React Query) for server state management, handling data fetching, caching, and synchronization. No global client state library is used - components manage local state with React hooks.

**UI Component System**: shadcn/ui components based on Radix UI primitives, providing accessible, unstyled components that are customized with Tailwind CSS. The design system follows a "New York" style variant with neutral base colors and CSS variables for theming.

**Styling Strategy**: Tailwind CSS with a custom design system defined in tailwind.config.ts. The application uses CSS variables for dynamic theming support and follows design guidelines inspired by modern SaaS products (Stripe, Linear, Notion). Typography uses Inter font for primary text and includes specific spacing primitives (multiples of 4px).

**Form Handling**: React Hook Form with Zod schema validation via @hookform/resolvers, providing type-safe form validation that matches backend schema definitions.

**Page Structure**:
- **Landing Page** (`/`): Marketing content including hero section, feature grids, pricing, and email signup
- **Dashboard** (`/dashboard`): Authenticated user overview with expense statistics and recent activity
- **Expenses** (`/expenses`): List view with filtering and search capabilities
- **Expense Form** (`/expenses/new`, `/expenses/edit/:id`): Create and edit expense entries
- **Analytics** (`/analytics`): Data visualization and reporting interface

### Backend Architecture

**Framework**: Express.js with TypeScript, using ES modules for modern JavaScript syntax.

**Authentication Strategy**: Replit OAuth 2.0 / OpenID Connect integration using the passport-openid-client strategy. Session management is handled via express-session with PostgreSQL session storage (connect-pg-simple). The authentication flow redirects unauthenticated users to Replit's OAuth provider and stores user claims in the session.

**Session Storage**: Sessions are persisted in PostgreSQL using the `sessions` table, with a 7-day TTL. The session secret is stored in environment variables, and cookies are configured as secure and httpOnly.

**API Architecture**: RESTful API endpoints under `/api` prefix:
- `/api/auth/user` - Current user information
- `/api/categories` - Category CRUD operations
- `/api/expenses` - Expense CRUD operations with filtering
- `/api/analytics/stats` - Aggregated expense statistics

**Middleware Stack**:
1. JSON body parsing with raw body capture (for potential webhook verification)
2. URL-encoded body parsing
3. Request logging middleware that captures duration and response data
4. Passport session authentication
5. Route-specific authentication middleware (`isAuthenticated`)

**Error Handling**: Centralized error responses with appropriate HTTP status codes. Authentication errors (401) trigger client-side redirects to the login flow.

**Development vs Production**: 
- Development mode uses Vite middleware for HMR and includes Replit-specific plugins (cartographer, dev-banner)
- Production mode serves pre-built static assets from `dist/public`
- Build process uses esbuild to bundle the server code

### Data Storage

**Database**: PostgreSQL via Neon serverless driver (@neondatabase/serverless), enabling connection pooling and edge compatibility.

**ORM**: Drizzle ORM with schema-first approach. The schema is defined in TypeScript and provides type safety across the application.

**Schema Design**:

**Core Tables**:
- `sessions` - Express session storage (sid, sess jsonb, expire timestamp)
- `users` - User profiles (id, email, firstName, lastName, profileImageUrl, timestamps)
- `categories` - Expense categories (id, name, color, icon, userId, isDefault, timestamps)
- `expenses` - Expense entries (id, userId, categoryId, amount, currency, merchant, description, date, notes, status, receiptUrl, timestamps)
- `teams` - Team/organization entities (id, name, description, ownerId, timestamps)
- `teamMembers` - Team membership and roles (id, teamId, userId, role, timestamps)

**Relationships**:
- Users → Expenses (one-to-many)
- Users → Categories (one-to-many)
- Categories → Expenses (one-to-many)
- Teams → TeamMembers (one-to-many)
- Users → TeamMembers (one-to-many)

**Validation**: Zod schemas generated from Drizzle schemas using drizzle-zod, ensuring consistent validation between database constraints and API input validation.

**Migration Strategy**: Drizzle Kit for schema migrations, with migrations stored in the `migrations` folder. Database pushes use `drizzle-kit push` command.

### Authentication & Authorization

**Provider**: Replit OAuth 2.0 with OpenID Connect discovery. The issuer URL defaults to `https://replit.com/oidc` but can be overridden via environment variables.

**User Provisioning**: Automatic user upsert on successful authentication. User records are created/updated based on OAuth claims (sub, email, given_name, family_name, picture).

**Session Management**: Cookie-based sessions with PostgreSQL persistence. Sessions include user claims and token information for potential API integrations.

**Authorization Pattern**: Route-level middleware (`isAuthenticated`) protects all authenticated endpoints. User ID is extracted from `req.user.claims.sub` to scope data access.

**Security Considerations**:
- HTTPS-only cookies in production
- Session secret stored in environment variables
- 7-day session expiration with automatic renewal
- CSRF protection through SameSite cookie attributes

### External Dependencies

**UI Component Libraries**:
- Radix UI primitives (accordion, alert-dialog, avatar, checkbox, dialog, dropdown-menu, etc.)
- Lucide React for icons
- class-variance-authority for component variant management
- cmdk for command palette functionality
- date-fns for date manipulation

**Data Fetching & State**:
- @tanstack/react-query for server state management and caching

**Form & Validation**:
- react-hook-form for form state management
- zod for schema validation
- @hookform/resolvers for integration

**Database & ORM**:
- @neondatabase/serverless for PostgreSQL connectivity
- drizzle-orm for database queries and schema definition
- drizzle-zod for schema-to-validation conversion

**Authentication**:
- passport for authentication middleware
- openid-client for OAuth 2.0 / OIDC integration
- express-session for session management
- connect-pg-simple for PostgreSQL session store
- memoizee for OIDC configuration caching

**Development Tools**:
- Vite for development server and build tooling
- @vitejs/plugin-react for React Fast Refresh
- @replit/vite-plugin-runtime-error-modal for error overlay
- @replit/vite-plugin-cartographer for Replit integration
- @replit/vite-plugin-dev-banner for development indicators

**Build & Runtime**:
- tsx for TypeScript execution in development
- esbuild for production server bundling
- TypeScript for type checking (not for compilation)

**Environment Variables Required**:
- `DATABASE_URL` - PostgreSQL connection string
- `SESSION_SECRET` - Session encryption key
- `REPL_ID` - Replit application identifier
- `ISSUER_URL` - OAuth provider URL (optional, defaults to Replit)
- `REPLIT_DOMAINS` - Allowed domains for OAuth callbacks
- `NODE_ENV` - Environment designation (development/production)