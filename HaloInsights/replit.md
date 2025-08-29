# Halo Analytics Platform

## Overview

Halo is a modern AI-powered analytics platform built with React frontend and Express.js backend. The application provides data visualization, AI chat assistance, and intelligent alerting capabilities. It features a clean, modern UI using shadcn/ui components and integrates with Snowflake for data operations.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui component library
- **State Management**: TanStack Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Build Tool**: Vite for fast development and optimized builds
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **External Integration**: Snowflake for data analytics
- **Development**: tsx for TypeScript execution in development

### Key Design Decisions
- **Monorepo Structure**: Shared types and schemas between client and server in `/shared` directory
- **Type Safety**: End-to-end TypeScript with shared Zod schemas for validation
- **Modern React Patterns**: Functional components with hooks, no class components
- **Component Library**: shadcn/ui for consistent, accessible UI components
- **Database**: Serverless PostgreSQL for scalability and ease of deployment

## Key Components

### Frontend Pages
- **Dashboard**: Main analytics dashboard with embedded Tableau visualizations
- **Chat**: AI assistant interface for data queries and insights
- **Alerts**: Alert management system for data monitoring

### Backend Services
- **Storage Service**: Abstracted data layer with in-memory implementation for development
- **Snowflake Service**: Integration service for Snowflake data warehouse operations
- **API Routes**: RESTful endpoints for alerts, chat, and dashboard data

### UI Components
- **Layout**: Consistent page layout with navigation
- **TopNavigation**: Header with logo, search, notifications, and settings
- **NotificationBell**: Real-time notification system
- **QuickSearch**: Global search functionality
- **SettingsDropdown**: User preferences and account management

## Data Flow

1. **Client Requests**: React components use TanStack Query to make API calls
2. **API Layer**: Express.js routes handle requests and validate data with Zod schemas
3. **Data Layer**: Storage service abstracts database operations using Drizzle ORM
4. **External Data**: Snowflake integration for analytics data processing
5. **Real-time Updates**: Query invalidation and refetching for live data updates

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **drizzle-orm**: Type-safe ORM for database operations
- **snowflake-sdk**: Snowflake data warehouse integration
- **@tanstack/react-query**: Server state management
- **wouter**: Lightweight React router

### UI Dependencies
- **@radix-ui/***: Accessible component primitives
- **tailwindcss**: Utility-first CSS framework
- **lucide-react**: Icon library
- **react-hook-form**: Form management
- **@hookform/resolvers**: Form validation integration

### Development Dependencies
- **vite**: Build tool and development server
- **tsx**: TypeScript execution for Node.js
- **drizzle-kit**: Database schema management

## Deployment Strategy

### Development
- **Local Development**: `npm run dev` starts both frontend (Vite) and backend (tsx) concurrently
- **Database**: Drizzle schema management with `npm run db:push`
- **Environment**: Uses DATABASE_URL and Snowflake credentials from environment variables

### Production
- **Build Process**: `npm run build` creates optimized frontend bundle and compiles backend
- **Deployment Target**: Replit autoscale deployment
- **Database**: Neon serverless PostgreSQL for production
- **Static Assets**: Frontend served as static files from Express server

### Configuration
- **Port**: Application runs on port 5000
- **Database**: PostgreSQL with Drizzle migrations in `/migrations` directory
- **Assets**: Logo and static assets in `/attached_assets` directory

## Changelog
```
Changelog:
- June 16, 2025. Initial setup
```

## User Preferences
```
Preferred communication style: Simple, everyday language.
```