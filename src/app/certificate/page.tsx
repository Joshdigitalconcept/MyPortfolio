import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Lock, Mail, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export const metadata: Metadata = {
  title: 'Certificates | Josh Digital Concept',
  description: 'View certifications and qualifications achieved by Fasinu Joshua.',
};

function RequestCertificateDialog() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button size="lg">
          <Mail className="mr-2 h-4 w-4" />
          Request Access
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2">
            <Award className="h-5 w-5" />
            Request My Certificates
          </AlertDialogTitle>
          <AlertDialogDescription>
            I'd be happy to share my certifications with you. Please reach out to me directly to request access.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogAction asChild>
            <Link href="/#contact">Contact Me</Link>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default function CertificatePage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
      <div className="container mx-auto px-4 py-8">
        <Button asChild variant="ghost" className="absolute top-8 left-4">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>
        
        <div className="max-w-2xl mx-auto text-center">
            <Card className="glassmorphism">
                <CardHeader>
                    <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Lock className="w-10 h-10" />
                    </div>
                    <CardTitle className="text-3xl font-bold font-headline">Certificates Locked</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <p className="text-xl text-muted-foreground">
                        This section is coming soon.
                    </p>
                    <p className="text-muted-foreground">
                        My collection of certificates and qualifications is currently being curated. Access is available upon request for recruitment or verification purposes.
                    </p>
                    <RequestCertificateDialog />
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
