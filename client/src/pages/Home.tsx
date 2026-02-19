import { usePhotos } from "@/hooks/use-photos";
import { Link } from "wouter";
import { ArrowRight, Camera, Waves } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { data: photos, isLoading } = usePhotos();

  // Featured photos (take first 3)
  const featuredPhotos = photos?.slice(0, 3) || [];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          {/* unsplash surf barrel wave */}
          <img 
            src="https://images.unsplash.com/photo-1502680390469-be75c86b636f?q=80&w=2070&auto=format&fit=crop"
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-9xl font-display font-bold text-white mb-6 tracking-tight">
              CHASING <span className="text-primary italic">SWELLS</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
              Capturing the raw energy and serene moments of Indonesia's coastline.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/gallery">
                <Button size="lg" className="rounded-full px-8 py-6 text-lg group bg-white text-black hover:bg-white/90">
                  View Gallery
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg" className="rounded-full px-8 py-6 text-lg border-white/30 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm">
                  Get in Touch
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent" />
        </motion.div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 leading-tight">
                Not just water,<br />but <span className="text-primary">emotion</span>.
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                My photography goes beyond the technicality of the sport. It's about the connection between the surfer and the ocean, the morning light hitting the spray, and the quiet moments between sets.
              </p>
              
              <div className="grid grid-cols-2 gap-8 mb-8">
                <div className="flex flex-col gap-2">
                  <Waves className="w-8 h-8 text-primary" />
                  <h3 className="font-bold text-lg">Surf</h3>
                  <p className="text-sm text-muted-foreground">Specializing in high-action surf photography from land and water.</p>
                </div>
                <div className="flex flex-col gap-2">
                  <Camera className="w-8 h-8 text-primary" />
                  <h3 className="font-bold text-lg">Lifestyle</h3>
                  <p className="text-sm text-muted-foreground">Documenting the vibrant culture and people surrounding the breaks.</p>
                </div>
              </div>

              <Link href="/about">
                <Button variant="link" className="p-0 text-primary hover:text-primary/80 text-lg">
                  Read more about me
                </Button>
              </Link>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl shadow-primary/10"
            >
              {/* unsplash surfer paddling out sunset */}
              <img 
                src="https://pixabay.com/get/g8269ecbb4620e5babf7ed9304e2432462dd714359617a81a506dba056975c8cff3efcd9e14308bda2e9d76f2b072112d9ac97dc625f2cc7bfac7e76d62abdc28_1280.jpg"
                alt="Philosophy"
                className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Work Preview */}
      <section className="py-24 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-2">Selected Works</h2>
              <p className="text-muted-foreground">Highlights from recent expeditions.</p>
            </div>
            <Link href="/gallery">
              <Button variant="outline" className="hidden md:flex">View All Works</Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {isLoading ? (
              [1, 2, 3].map((i) => (
                <div key={i} className="aspect-[3/4] bg-muted animate-pulse rounded-lg" />
              ))
            ) : (
              featuredPhotos.map((photo, i) => (
                <Link key={photo.id} href="/gallery">
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="group relative aspect-[3/4] overflow-hidden rounded-lg cursor-pointer"
                  >
                    <img 
                      src={photo.url} 
                      alt={photo.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <p className="text-white font-display text-xl">{photo.title}</p>
                    </div>
                  </motion.div>
                </Link>
              ))
            )}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link href="/gallery">
              <Button variant="outline" className="w-full">View All Works</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
