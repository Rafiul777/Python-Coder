# Daraz Lite Monorepo

A turborepo-style monorepo for Daraz Lite e-commerce platform built with Next.js 14 and NestJS.

## 🏗️ Workspace Structure

```
daraz-lite-monorepo/
├── apps/
│   ├── web/           # Next.js 14 App Router frontend
│   └── api/           # NestJS backend API
├── packages/
│   ├── ui/            # Shared UI components
│   ├── config/        # Shared configurations
│   └── typings/       # Shared TypeScript types
├── turbo.json         # Turborepo configuration
├── pnpm-workspace.yaml # PNPM workspaces config
└── package.json       # Root package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18.0.0
- pnpm >= 8.0.0
- PostgreSQL (for local development)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd daraz-lite-monorepo
```

2. Install dependencies:
```bash
pnpm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. Set up the database:
```bash
cd apps/api
pnpm db:migrate
```

### Development

Run all services in development mode:
```bash
pnpm dev
```

Run individual services:
```bash
# Frontend (Next.js)
pnpm --filter @daraz-lite/web dev

# Backend (NestJS)
pnpm --filter @daraz-lite/api start:dev

# UI package development
pnpm --filter @daraz-lite/ui dev
```

### Build

Build all packages and apps:
```bash
pnpm build
```

Build individual packages:
```bash
pnpm --filter @daraz-lite/web build
pnpm --filter @daraz-lite/api build
```

### Testing

Run all tests:
```bash
pnpm test
```

Run tests for individual packages:
```bash
pnpm --filter @daraz-lite/web test
pnpm --filter @daraz-lite/api test
```

## 📦 Packages

### @daraz-lite/ui
Shared UI components built with React, TypeScript, and Tailwind CSS.

```bash
pnpm --filter @daraz-lite/ui dev  # Start Storybook
```

### @daraz-lite/config
Shared configuration files (ESLint, Prettier, Tailwind).

### @daraz-lite/typings
Shared TypeScript types and interfaces.

## 🛠️ Tools & Technologies

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS
- **Backend**: NestJS, TypeScript, Prisma ORM
- **Database**: PostgreSQL with Prisma
- **Authentication**: JWT with Passport
- **UI Components**: class-variance-authority, clsx, tailwind-merge
- **Forms**: react-hook-form with zod validation
- **Data Fetching**: React Query (TanStack Query)
- **Styling**: Tailwind CSS
- **Monorepo**: PNPM workspaces with Turborepo
- **Code Quality**: ESLint, Prettier, Husky, lint-staged
- **Testing**: Jest, Testing Library

## 📋 Available Scripts

- `pnpm dev` - Run all apps in development mode
- `pnpm build` - Build all apps and packages
- `pnpm lint` - Lint all apps and packages
- `pnpm test` - Run all tests
- `pnpm clean` - Clean all build artifacts
- `pnpm type-check` - Run TypeScript type checking
- `pnpm format` - Format code with Prettier
- `pnpm install:all` - Install all dependencies

## 🔧 Configuration

### Environment Variables

Copy `.env.example` to `.env` and configure:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/daraz_lite"

# JWT
JWT_SECRET="your-super-secret-jwt-key"

# API
API_PORT=3001

# Web
NEXT_PUBLIC_API_URL="http://localhost:3001"
```

### Database

The API uses PostgreSQL with Prisma ORM. After setting up your database:

```bash
cd apps/api
pnpm db:migrate
pnpm db:generate
```

## 📚 Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [NestJS Documentation](https://docs.nestjs.com)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Turborepo Documentation](https://turbo.build/repo/docs)

## 🤝 Contributing

1. Follow the existing code style and patterns
2. Write tests for new features
3. Update documentation as needed
4. Use conventional commits: `feat: add new feature`

## 📄 License

This project is licensed under the MIT License.
