import { useState } from "react";
import { Photo } from "@shared/schema";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

interface PhotoGridProps {
  photos: Photo[];
}

export function PhotoGrid({ photos }: PhotoGridProps) {
  const [index, setIndex] = useState(-1);

  if (photos.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-muted-foreground">No photos found.</p>
      </div>
    );
  }

  // Transform photos for lightbox
  const slides = photos.map((photo) => ({
    src: photo.url,
    title: photo.title,
    description: photo.description || "",
  }));

  return (
    <>
      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {photos.map((photo, i) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="break-inside-avoid group relative cursor-pointer overflow-hidden rounded-lg bg-muted"
            onClick={() => setIndex(i)}
          >
            {/* Aspect ratio handling by masonry columns */}
            <img
              src={photo.url}
              alt={photo.title}
              className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
              <h3 className="text-white font-display font-medium text-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                {photo.title}
              </h3>
              {photo.location && (
                <p className="text-white/80 text-sm mt-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                  {photo.location}
                </p>
              )}
            </div>
            
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
               <div className="bg-white/10 backdrop-blur-md p-2 rounded-full text-white">
                 <ExternalLink className="w-4 h-4" />
               </div>
            </div>
          </motion.div>
        ))}
      </div>

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={slides}
      />
    </>
  );
}
