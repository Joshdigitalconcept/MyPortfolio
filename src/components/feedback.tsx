
'use client';

import { useState, useEffect, useActionState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { MessageSquarePlus, Send, LoaderCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { submitFeedbackForm } from '@/app/actions';

const initialState = {
  message: '',
  success: false,
  errors: null,
};

const SESSION_SHOWN_KEY = 'feedback-auto-shown';
const SESSION_CONFIRMATION_KEY = 'feedback-confirmation-shown';

export default function Feedback() {
  const [open, setOpen] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const { toast } = useToast();
  const [state, formAction, isSubmitting] = useActionState(submitFeedbackForm, initialState);

  useEffect(() => {
    const hasBeenShown = sessionStorage.getItem(SESSION_SHOWN_KEY);
    if (!hasBeenShown) {
      const timer = setTimeout(() => {
        setOpen(true);
        sessionStorage.setItem(SESSION_SHOWN_KEY, 'true');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    if (state.success) {
      toast({
        title: 'Success!',
        description: state.message,
      });
      setOpen(false);
    } else if (state.message && (state.errors || !state.success)) {
        const description = state.errors?.feedback?.[0] || state.message;
        toast({
            title: 'Oops!',
            description: description,
            variant: 'destructive',
        });
    }
  }, [state, toast]);
  
  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen && open) {
        const hasBeenShown = sessionStorage.getItem(SESSION_SHOWN_KEY) === 'true';
        const confirmationShown = sessionStorage.getItem(SESSION_CONFIRMATION_KEY) === 'true';

        if (hasBeenShown && !confirmationShown) {
            setShowConfirmation(true);
            sessionStorage.setItem(SESSION_CONFIRMATION_KEY, 'true');
            return;
        }
    }
    setOpen(isOpen);
  }

  return (
    <>
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogTrigger asChild>
          <Button
            variant="default"
            size="icon"
            className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg z-50 animate-pulse"
          >
            <MessageSquarePlus className="h-7 w-7" />
            <span className="sr-only">Provide Feedback</span>
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Share Your Feedback</DialogTitle>
            <DialogDescription>
              Have a suggestion or found a bug? Let me know. I appreciate your thoughts!
            </DialogDescription>
          </DialogHeader>
          <form action={formAction} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="feedback">Feedback</Label>
              <Textarea
                id="feedback"
                name="feedback"
                placeholder="What's on your mind?"
                required
                minLength={10}
                className="min-h-[120px]"
              />
               {state.errors?.feedback && <p className="text-sm font-medium text-destructive">{state.errors.feedback[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="name">Name (Optional)</Label>
              <Input
                id="name"
                name="name"
                placeholder="Your name"
              />
            </div>
            <DialogFooter>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Submit Feedback
                  </>
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      
      <AlertDialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <AlertDialogContent>
            <AlertDialogHeader>
                <AlertDialogTitle>Your Feedback is Invaluable</AlertDialogTitle>
                <AlertDialogDescription>
                    Your insights help me improve this portfolio. Even a small comment makes a big difference. Would you reconsider sharing your thoughts?
                </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
                <AlertDialogCancel onClick={() => setOpen(false)}>Maybe Later</AlertDialogCancel>
                <AlertDialogAction onClick={() => setShowConfirmation(false)}>I'll Give Feedback</AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
