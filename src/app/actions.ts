
'use server';

import { z } from 'zod';
import { initializeFirebase } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const contactSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

export type FormState = {
  message: string;
  success: boolean;
  errors?: {
    name?: string[];
    email?: string[];
    message?: string[];
  } | null;
};

export async function submitContactForm(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = contactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Please check your input.',
      success: false,
    };
  }
  
  const { firestore } = initializeFirebase();
  if (!firestore) return { message: 'Configuration error.', success: false };

  try {
    // Non-awaiting write would be handled differently on server, but in Server Actions 
    // we return after the doc is queued. Note: For public forms, we don't blocking-await 
    // unless strictly needed.
    addDoc(collection(firestore, 'contacts'), {
      ...validatedFields.data,
      timestamp: serverTimestamp(),
    });

    return {
      message: 'Thank you! Message sent.',
      success: true,
      errors: null,
    };
  } catch (error) {
    return {
      message: 'An error occurred.',
      success: false,
      errors: null,
    };
  }
}

const feedbackSchema = z.object({
    feedback: z.string().min(10, { message: 'Feedback must be at least 10 characters.' }),
    name: z.string().optional(),
});

export async function submitFeedbackForm(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = feedbackSchema.safeParse({
    feedback: formData.get('feedback'),
    name: formData.get('name'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors as any,
      message: 'Please check your input.',
      success: false,
    };
  }

  const { firestore } = initializeFirebase();
  if (!firestore) return { message: 'Configuration error.', success: false };

  try {
    addDoc(collection(firestore, 'feedback'), {
      name: validatedFields.data.name || 'Anonymous',
      feedback: validatedFields.data.feedback,
      timestamp: serverTimestamp(),
    });

    return {
      message: 'Thank you for your feedback!',
      success: true,
      errors: null,
    };
  } catch (error) {
    return {
      message: 'An error occurred.',
      success: false,
      errors: null,
    };
  }
}
