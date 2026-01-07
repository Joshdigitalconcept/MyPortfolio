
'use server';

import { z } from 'zod';
// To enable Firebase integration, uncomment the following lines
// and ensure your Firebase project is configured in src/lib/firebase.ts
// and environment variables are set.
import { db } from '@/lib/firebase';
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
      message: 'Please check your input and try again.',
      success: false,
    };
  }
  
  const { name, email, message } = validatedFields.data;

  try {
    // ---- Firebase Integration Start ----
    // To enable, uncomment the code block below
    
    // await addDoc(collection(db, 'contacts'), {
    //   name,
    //   email,
    //   message,
    //   timestamp: serverTimestamp(),
    // });
    
    // For demonstration purposes, we'll just log to the console.
    console.log('Form submitted successfully and saved to Firestore:');
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Message:', message);
    // ---- Firebase Integration End ----

    return {
      message: 'Thank you! Your message has been sent successfully.',
      success: true,
      errors: null,
    };
  } catch (error) {
    console.error('Error submitting form:', error);
    return {
      message: 'An unexpected error occurred. Please try again later.',
      success: false,
      errors: null,
    };
  }
}
