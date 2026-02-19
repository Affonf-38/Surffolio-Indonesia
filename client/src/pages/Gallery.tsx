import { usePhotos } from "@/hooks/use-photos";
import { PhotoGrid } from "@/components/PhotoGrid";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Gallery() {
  const { data: photos, isLoading, error } = usePhotos();

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold mb-6"
          >
            The Collection
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg"
          >
            A curated selection of moments from the Indonesian archipelago. 
            From the heavy barrels of Uluwatu to the pristine peelers of the Mentawais.
          </motion.p>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : error ? (
          <div className="text-center py-20 text-destructive">
            Failed to load gallery. Please try again later.
          </div>
        ) : (
          <PhotoGrid photos={photos || []} />
        )}
      </div>
    </div>
  );
}
