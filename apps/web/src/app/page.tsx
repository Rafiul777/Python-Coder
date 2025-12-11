'use client';

import { Button, Card } from '@repo/ui';
import { formatDate } from '@repo/utils';

export default function Home() {
  const today = formatDate(new Date());

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">Welcome to the Monorepo</h1>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <h2 className="text-2xl font-semibold mb-4">Next.js 14</h2>
            <p className="text-gray-600 mb-4">
              This is a Next.js 14 app using the App Router with TypeScript and Tailwind CSS.
            </p>
            <p className="text-sm text-gray-500">Today: {today}</p>
          </Card>

          <Card>
            <h2 className="text-2xl font-semibold mb-4">NestJS API</h2>
            <p className="text-gray-600 mb-4">
              Backend API built with NestJS, featuring health checks and configuration management.
            </p>
            <Button onClick={() => alert('Button clicked!')}>Test Button</Button>
          </Card>

          <Card>
            <h2 className="text-2xl font-semibold mb-4">Shared Packages</h2>
            <p className="text-gray-600 mb-4">
              Common UI components and utilities shared across the monorepo.
            </p>
            <div className="flex gap-2">
              <Button variant="primary" size="sm">
                Primary
              </Button>
              <Button variant="secondary" size="sm">
                Secondary
              </Button>
              <Button variant="outline" size="sm">
                Outline
              </Button>
            </div>
          </Card>

          <Card>
            <h2 className="text-2xl font-semibold mb-4">Features</h2>
            <ul className="text-gray-600 space-y-2">
              <li>✅ TypeScript (strict mode)</li>
              <li>✅ ESLint & Prettier</li>
              <li>✅ React Query</li>
              <li>✅ Tailwind CSS</li>
              <li>✅ Docker Compose</li>
            </ul>
          </Card>
        </div>
      </div>
    </main>
  );
}
