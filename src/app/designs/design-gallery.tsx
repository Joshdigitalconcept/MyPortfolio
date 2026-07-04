'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { X, LayoutDashboard } from 'lucide-react';
import { designImages as hardcodedImages } from '@/lib/data';
import { Card } from '@/components/ui/card';
import { useCollection, useFirestore } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';

export default function DesignGallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const firestore = useFirestore();

  // Fetch dynamic designs from Cloud
  const designsQuery = useMemo(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'projects'), where('category', '==', 'Design'));
  }, [firestore]);

  const { data: cloudDesigns, loading } = useCollection<any>(designsQuery);

  const allDesigns = useMemo(() => {
    const cloudUrls = (cloudDesigns || [])
      .map(d => d.imageUrl)
      .filter(url => !!url);
    
    // Combine cloud designs with hardcoded ones
    // We filter duplicates just in case
    return Array.from(new Set([...cloudUrls, ...hardcodedImages]));
  }, [cloudDesigns]);

  return (
    <div>
      {loading && (
        <div className="flex justify-center py-12">
          <div className="animate-pulse flex space-x-2">
            <div className="h-2 w-2 bg-primary rounded-full"></div>
            <div className="h-2 w-2 bg-primary rounded-full"></div>
            <div className="h-2 w-2 bg-primary rounded-full"></div>
          </div>
        </div>
      )}

      <div className="columns-2 sm:columns-3 md:columns-4 lg:columns-5 gap-4 space-y-4">
        {allDesigns.map((src, index) => (
          <div key={index} className="break-inside-avoid" onClick={() => setSelectedImage(src)}>
            <Card className="overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl border-none">
              <img
                src={src}
                alt={`Design work ${index + 1}`}
                className="w-full h-auto object-cover rounded-lg"
                loading="lazy"
              />
            </Card>
          </div>
        ))}
      </div>

      {allDesigns.length === 0 && !loading && (
        <div className="text-center py-20 border-2 border-dashed rounded-lg">
          <LayoutDashboard className="mx-auto h-12 w-12 text-muted-foreground/30 mb-4" />
          <p className="text-muted-foreground">No designs found in the gallery.</p>
        </div>
      )}

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage}
                alt="Selected design"
                className="w-auto h-auto max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <X className="w-8 h-8" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
