# Monorepo - Next.js 14 & NestJS

A modern full-stack monorepo powered by pnpm workspaces, featuring Next.js 14 (App Router) frontend and NestJS backend with shared packages.

## 🏗️ Project Structure

```
.
├── apps/
│   ├── web/                 # Next.js 14 App Router frontend
│   │   ├── src/
│   │   │   ├── app/        # App Router pages
│   │   │   ├── components/ # React components
│   │   │   └── lib/        # Utilities & helpers
│   │   ├── next.config.js
│   │   └── tailwind.config.ts
│   │
│   └── api/                # NestJS backend
│       ├── src/
│       │   ├── config/     # Configuration & env validation
│       │   ├── health/     # Health check module
│       │   ├── common/     # Shared filters, guards, etc.
│       │   ├── app.module.ts
│       │   └── main.ts
│       └── nest-cli.json
│
├── packages/
│   ├── ui/                 # Shared UI components
│   │   └── src/
│   │       └── components/
│   │
│   ├── utils/              # Shared utilities
│   │   └── src/
│   │
│   └── tsconfig/           # Shared TypeScript configs
│       ├── base.json
│       ├── nextjs.json
│       └── nestjs.json
│
├── docker-compose.yml      # PostgreSQL database
├── pnpm-workspace.yaml     # pnpm workspace config
└── package.json            # Root package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18.0.0
- pnpm >= 8.0.0
- Docker & Docker Compose (for PostgreSQL)

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd <project-directory>
```

2. Install dependencies:

```bash
pnpm install
```

3. Copy environment files:

```bash
cp .env.example .env
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
```

4. Start the PostgreSQL database:

```bash
docker-compose up -d
```

5. Start the development servers:

```bash
pnpm dev
```

This will start:

- **Web app**: http://localhost:3000
- **API**: http://localhost:3001
- **API Health Check**: http://localhost:3001/api/health

## 📦 Available Scripts

### Root Level

- `pnpm dev` - Start all apps in development mode
- `pnpm dev:web` - Start only the web app
- `pnpm dev:api` - Start only the API
- `pnpm build` - Build all apps
- `pnpm build:web` - Build only the web app
- `pnpm build:api` - Build only the API
- `pnpm test` - Run tests for all apps
- `pnpm lint` - Lint all apps
- `pnpm format` - Format code with Prettier
- `pnpm format:check` - Check code formatting
- `pnpm typecheck` - Type check all apps
- `pnpm clean` - Clean all build artifacts and node_modules

### App-Specific Scripts

Navigate to the app directory and run:

#### Web App (`apps/web`)

```bash
cd apps/web
pnpm dev        # Start dev server
pnpm build      # Build for production
pnpm start      # Start production server
pnpm lint       # Lint code
pnpm typecheck  # Type check
```

#### API (`apps/api`)

```bash
cd apps/api
pnpm dev        # Start dev server with watch mode
pnpm build      # Build for production
pnpm start:prod # Start production server
pnpm test       # Run tests
pnpm lint       # Lint code
pnpm typecheck  # Type check
```

## 🛠️ Tech Stack

### Frontend (Web)

- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **React Query** - Data fetching and state management
- **ESLint & Prettier** - Code quality

### Backend (API)

- **NestJS** - Progressive Node.js framework
- **TypeScript** - Type safety
- **Class Validator** - Request validation
- **ConfigService** - Environment management
- **Terminus** - Health checks
- **Jest** - Testing framework

### Shared Packages

- **@repo/ui** - Shared React components
- **@repo/utils** - Shared utility functions
- **@repo/tsconfig** - Shared TypeScript configurations

### DevOps

- **pnpm** - Fast, efficient package manager
- **Docker Compose** - PostgreSQL database
- **ESLint** - Linting
- **Prettier** - Code formatting

## 🔧 Configuration

### Environment Variables

#### Root `.env`

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/monorepo_dev
API_PORT=3001
NODE_ENV=development
NEXT_PUBLIC_API_URL=http://localhost:3001
```

#### API `.env` (`apps/api/.env`)

```env
NODE_ENV=development
API_PORT=3001
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/monorepo_dev
```

#### Web `.env` (`apps/web/.env`)

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### TypeScript Configuration

The monorepo uses a shared TypeScript configuration approach:

- `packages/tsconfig/base.json` - Base configuration
- `packages/tsconfig/nextjs.json` - Next.js specific config
- `packages/tsconfig/nestjs.json` - NestJS specific config

## 🗄️ Database

The project uses PostgreSQL via Docker Compose:

```bash
# Start database
docker-compose up -d

# Stop database
docker-compose down

# View logs
docker-compose logs -f postgres

# Reset database (removes all data)
docker-compose down -v
```

**Database Credentials:**

- Host: `localhost`
- Port: `5432`
- Database: `monorepo_dev`
- Username: `postgres`
- Password: `postgres`

## 🧪 Testing

```bash
# Run all tests
pnpm test

# Run tests for specific app
pnpm test:web
pnpm test:api

# Run tests in watch mode (in app directory)
cd apps/api
pnpm test:watch

# Run tests with coverage
pnpm test:cov
```

## 📝 Code Quality

### Linting

```bash
# Lint all packages
pnpm lint

# Lint specific app
cd apps/web
pnpm lint
```

### Formatting

```bash
# Format all files
pnpm format

# Check formatting
pnpm format:check
```

### Type Checking

```bash
# Type check all packages
pnpm typecheck

# Type check specific app
cd apps/api
pnpm typecheck
```

## 🏗️ Adding New Packages

### Create a New Shared Package

1. Create package directory:

```bash
mkdir -p packages/my-package/src
```

2. Create `package.json`:

```json
{
  "name": "@repo/my-package",
  "version": "0.0.0",
  "private": true,
  "main": "./src/index.ts"
}
```

3. Add to workspace in `pnpm-workspace.yaml` (already configured)

4. Use in apps:

```json
{
  "dependencies": {
    "@repo/my-package": "workspace:*"
  }
}
```

## 🚢 Production Build

### Build All Apps

```bash
pnpm build
```

### Build Specific App

```bash
pnpm build:web
pnpm build:api
```

### Start Production Servers

#### Web

```bash
cd apps/web
pnpm build
pnpm start
```

#### API

```bash
cd apps/api
pnpm build
pnpm start:prod
```

## 🐛 Troubleshooting

### Clear all node_modules and reinstall

```bash
pnpm clean
pnpm install
```

### Database connection issues

```bash
# Restart database
docker-compose restart postgres

# Check database logs
docker-compose logs postgres
```

### Port already in use

```bash
# Find and kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Find and kill process on port 3001
lsof -ti:3001 | xargs kill -9
```

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [NestJS Documentation](https://docs.nestjs.com)
- [pnpm Workspaces](https://pnpm.io/workspaces)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [React Query](https://tanstack.com/query/latest)

## 📄 License

This project is private and proprietary.
