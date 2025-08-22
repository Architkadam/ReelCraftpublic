# Faceless AI Video Generator

## Overview

Faceless AI Video Generator is a modern full-stack web application that allows users to create viral-ready videos using AI-powered tools. The platform integrates Google Veo 3-style video generation, premium voice synthesis, and automated script generation to produce engaging faceless content for social media platforms like TikTok, Instagram, and YouTube.

The application features a React-based frontend with shadcn/ui components, an Express.js backend with TypeScript, and uses Drizzle ORM with PostgreSQL for data persistence. The system is designed to handle video creation workflows, analytics tracking, and user management with a focus on creating viral content.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: TailwindCSS with custom CSS variables for theming
- **State Management**: TanStack React Query for server state and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints with JSON responses
- **Middleware**: Custom logging, error handling, and request processing
- **Development**: Hot reloading with Vite integration in development mode

### Database Layer
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL with Neon serverless hosting
- **Schema**: Comprehensive tables for users, videos, analytics, and automation settings
- **Storage Strategy**: In-memory storage interface with production database fallback

### AI Service Integration
- **Video Generation**: Google Veo 3-style API integration for cinematic video creation
- **Voice Synthesis**: Premium TTS services (ElevenLabs-style) with multiple voice options
- **Script Generation**: OpenAI GPT-4 integration for viral content script creation
- **Prompt Enhancement**: AI-powered prompt optimization for better video generation

### Application Features
- **Video Creator**: Multi-step video creation workflow with customizable settings
- **Analytics Dashboard**: Video performance tracking with platform-specific metrics
- **Business Tools**: Enterprise features and team collaboration capabilities
- **Results Showcase**: Trending videos display with engagement metrics

## External Dependencies

### Core Technologies
- **@neondatabase/serverless**: PostgreSQL serverless database connectivity
- **drizzle-orm**: Type-safe ORM with PostgreSQL dialect
- **@tanstack/react-query**: Server state management and caching
- **@radix-ui/***: Accessible UI component primitives
- **tailwindcss**: Utility-first CSS framework

### AI Services
- **OpenAI API**: GPT-4 integration for script generation and prompt enhancement
- **Google Veo 3**: Video generation API (simulated in current implementation)
- **ElevenLabs**: Voice synthesis API (simulated in current implementation)

### Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Type safety and development experience
- **ESBuild**: Production bundling for server code
- **Replit**: Development environment integration

### UI/UX Libraries
- **class-variance-authority**: Component variant management
- **clsx**: Conditional CSS class composition
- **date-fns**: Date manipulation utilities
- **lucide-react**: Icon library
- **react-hook-form**: Form state management
- **zod**: Runtime type validation

### Session Management
- **express-session**: Session handling middleware
- **connect-pg-simple**: PostgreSQL session store integration

The application is designed for scalability with clear separation of concerns, type safety throughout the stack, and integration points for various AI services that can be easily swapped or upgraded as needed.