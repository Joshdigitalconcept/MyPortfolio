
'use client';

import { useEffect } from 'react';
import { errorEmitter } from '@/firebase/error-emitter';
import { useToast } from '@/hooks/use-toast';
import { FirestorePermissionError } from '@/firebase/errors';

export function FirebaseErrorListener() {
  const { toast } = useToast();

  useEffect(() => {
    const handlePermissionError = (error: FirestorePermissionError) => {
      console.error('Firebase Permission Error:', error);
      
      const details = error.context?.requestResourceData 
        ? `\nPayload: ${JSON.stringify(error.context.requestResourceData).substring(0, 50)}...` 
        : '';

      toast({
        title: 'Access Denied',
        description: `You don't have permission to ${error.context?.operation} at ${error.context?.path}.${details}`,
        variant: 'destructive',
      });
    };

    errorEmitter.on('permission-error', handlePermissionError);
    return () => {
      errorEmitter.removeListener('permission-error', handlePermissionError);
    };
  }, [toast]);

  return null;
}
