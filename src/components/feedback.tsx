
'use client';

import { useState, useEffect } from 'react';
import { useFormState } from 'react-dom';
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

export default function Feedback() {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const [state, formAction] = useFormState(submitFeedbackForm, initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setIsSubmitting(false);
    if (state.success) {
      toast({
        title: 'Success!',
        description: state.message,
      });
      setOpen(false); // Close dialog on success
    } else if (state.message && (state.errors || !state.success)) {
        // Show error for specific fields or a general error
        const description = state.errors?.feedback?.[0] || state.message;
        toast({
            title: 'Oops!',
            description: description,
            variant: 'destructive',
        });
    }
  }, [state, toast]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(event.currentTarget);
    formAction(formData);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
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
        <form onSubmit={handleSubmit} className="space-y-4">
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
  );
}
