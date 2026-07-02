
'use client';

import { useEffect } from 'react';
import { errorEmitter } from '@/firebase/error-emitter';
import { useToast } from '@/hooks/use-toast';
import { FirestorePermissionError } from '@/firebase/errors';

export function FirebaseErrorListener() {
  const { toast } = useToast();

  useEffect(() => {
    const handlePermissionError = (error: FirestorePermissionError) => {
      // Always log to console for developers
      console.error('Firebase Permission Error:', error);
      
      // DO NOT show toasts for 'get' or 'list' (read) operations.
      // This prevents annoying 'Access Denied' popups for public visitors 
      // when the background project sync fails.
      if (error.context?.operation === 'get' || error.context?.operation === 'list') {
        return;
      }

      toast({
        title: 'Action Restricted',
        description: `You don't have permission to ${error.context?.operation} this data. Only the verified admin can perform this action.`,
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
