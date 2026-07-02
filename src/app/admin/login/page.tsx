
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';
import { useUser } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { LoaderCircle, Lock } from 'lucide-react';
import Link from 'next/link';

const ADMIN_EMAIL = "fasinujoshua0@gmail.com";

export default function AdminLoginPage() {
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const { user, auth } = useUser();
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (user) {
      if (user.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
        router.push('/admin/dashboard');
      } else {
        // Log out unauthorized users who might have reached here
        if (auth) signOut(auth);
      }
    }
  }, [user, router, auth]);

  const handleGoogleLogin = async () => {
    if (!auth) {
      toast({
        title: 'Configuration Error',
        description: 'Firebase is not yet connected. Please check your environment variables.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoggingIn(true);
    const provider = new GoogleAuthProvider();
    
    try {
      const result = await signInWithPopup(auth, provider);
      const signedInUser = result.user;

      if (signedInUser.email?.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
        await signOut(auth);
        toast({
          title: 'Access Denied',
          description: `The account ${signedInUser.email} is not authorized for this portal.`,
          variant: 'destructive',
        });
      } else {
        toast({
          title: 'Welcome back, Admin!',
          description: 'Redirecting to your dashboard...',
        });
        router.push('/admin/dashboard');
      }
    } catch (error: any) {
      if (error.code === 'auth/popup-closed-by-user') {
        setIsLoggingIn(false);
        return;
      }
      console.error('Login error:', error);
      toast({
        title: 'Login Failed',
        description: error.message || 'An error occurred during Google Sign-In.',
        variant: 'destructive',
      });
    } finally {
      setIsLoggingIn(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md glassmorphism border-primary/20">
        <CardHeader className="text-center">
          <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock className="w-6 h-6" />
          </div>
          <CardTitle className="text-2xl font-bold font-headline">Admin Portal</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-center text-muted-foreground text-sm">
            Sign in with your authorized Google account to manage your portfolio.
          </p>
          <Button 
            onClick={handleGoogleLogin} 
            variant="outline" 
            className="w-full h-12 gap-3 hover:bg-primary/5 transition-all" 
            disabled={isLoggingIn}
          >
            {isLoggingIn ? (
              <LoaderCircle className="h-5 w-5 animate-spin" />
            ) : (
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
            )}
            {isLoggingIn ? 'Connecting...' : 'Sign In with Google'}
          </Button>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button asChild variant="ghost" size="sm">
            <Link href="/">Back to Portfolio</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
