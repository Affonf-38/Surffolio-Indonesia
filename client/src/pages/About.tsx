import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function About() {
  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-2xl overflow-hidden sticky top-32">
              {/* unsplash photographer holding camera beach */}
              <img 
                src="https://pixabay.com/get/gf337c016a8ee23e765268642bc75f1eb91e5e7e42a68eccf2f3906409afd22b5eab4457d3409bcbf82886746c429891d0fbf4d5301dd7aad08440706300c6f12_1280.jpg" 
                alt="Photographer"
                className="w-full h-full object-cover"
              />
              
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-primary/20 rounded-full blur-2xl" />
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-8"
          >
            <div>
              <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-2">About The Artist</h2>
              <h1 className="text-4xl md:text-5xl font-display font-bold leading-tight">
                Kainoa M.
              </h1>
            </div>

            <div className="prose prose-invert prose-lg text-muted-foreground">
              <p>
                Born in Hawaii and now based in Bali, I've spent my life chasing the perfect wave—not just to ride it, but to capture its fleeting beauty.
              </p>
              <p>
                My journey into photography began when I realized that the feeling of being in the ocean was something I wanted to share with those who stayed on dry land. The play of light on the water's surface, the raw power of a breaking wave, and the serene moments in between sets are what drive my creative vision.
              </p>
              <p>
                I specialize in water photography, often swimming out into the impact zone with my housing to get the angles that tell the true story of the surf. Indonesia offers a canvas unlike any other, with its crystal clear waters, perfect reef breaks, and vibrant coastal culture.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 py-6 border-y border-border/50">
              <div>
                <h3 className="font-bold text-foreground text-xl mb-1">10+</h3>
                <p className="text-sm text-muted-foreground">Years Experience</p>
              </div>
              <div>
                <h3 className="font-bold text-foreground text-xl mb-1">50+</h3>
                <p className="text-sm text-muted-foreground">Magazine Features</p>
              </div>
              <div>
                <h3 className="font-bold text-foreground text-xl mb-1">International</h3>
                <p className="text-sm text-muted-foreground">Workshops Led</p>
              </div>
              <div>
                <h3 className="font-bold text-foreground text-xl mb-1">Canon</h3>
                <p className="text-sm text-muted-foreground">Ambassador</p>
              </div>
            </div>

            <div className="flex gap-4">
              <Link href="/contact">
                <Button size="lg" className="rounded-full px-8">Work With Me</Button>
              </Link>
              <Link href="/gallery">
                <Button variant="outline" size="lg" className="rounded-full px-8">View Portfolio</Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
