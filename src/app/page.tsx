"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/context/UserContext';
import SignUpForm from '@/components/SignUpForm';

export default function SignUpPage() {
  const { user, isLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && user) {
      router.replace('/dashboard');
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
        <div className="h-10 w-64 mb-8 bg-muted animate-pulse rounded-md" />
        <div className="h-96 w-full max-w-md bg-muted animate-pulse rounded-md" />
      </div>
    );
  }

  // While redirecting, it's better to show nothing than a flash of the signup page
  if (user) {
    return null;
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4 antialiased">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          {/* <Logo className="justify-center mb-4" /> */}
          <h2 className="mt-2 text-3xl font-bold tracking-tight font-headline">
            Chart Your Future
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Sign up to get personalized career guidance for Class 10 students.
          </p>
        </div>
        <SignUpForm />
      </div>
    </main>
  );
}
