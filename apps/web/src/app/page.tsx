import { Button } from '@daraz-lite/ui';
import { Card, CardHeader, CardTitle, CardContent } from '@daraz-lite/ui';

export default function HomePage() {
  return (
    <div className="container mx-auto py-10">
      <div className="flex flex-col items-center space-y-6 text-center">
        <h1 className="text-4xl font-bold tracking-tight">
          Welcome to Daraz Lite
        </h1>
        <p className="text-muted-foreground max-w-2xl">
          A modern e-commerce platform built with Next.js 14 and NestJS
        </p>
        
        <div className="flex space-x-4">
          <Button>Get Started</Button>
          <Button variant="outline">Learn More</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
        <Card>
          <CardHeader>
            <CardTitle>Fast & Modern</CardTitle>
          </CardHeader>
          <CardContent>
            Built with Next.js 14 App Router for optimal performance and developer experience.
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Robust Backend</CardTitle>
          </CardHeader>
          <CardContent>
            Powered by NestJS with TypeScript, providing a scalable and maintainable API.
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Shared Components</CardTitle>
          </CardHeader>
          <CardContent>
            Reusable UI components built with Tailwind CSS and class-variance-authority.
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
