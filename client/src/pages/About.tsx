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
              <img
                src="/Surf/IMG_4640.JPG"
                alt="Alexander Fontaine"
                className="w-full h-full object-cover"
              />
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
              <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-2">
                À propos
              </h2>
              <h1 className="text-4xl md:text-5xl font-display font-bold leading-tight">
                Alexander Fontaine
              </h1>
            </div>

            <div className="prose prose-invert prose-lg text-muted-foreground">
              <p>
                Né à Grenoble, les pieds dans la neige avant même de savoir
                marcher. Ici on nait avec des skis aux pieds, et moi ça n'a pas
                raté — les premières années c'était les pistes, le froid et la
                poudreuse. Mais un jour, quelqu'un m'a parlé de l'océan.
              </p>
              <p>
                Tout a changé sur la Gold Coast en Australie, là où j'ai appris
                à surfer pour la première fois. Les vagues, le soleil, la
                culture du surf — c'était une autre vie. Alors quand l'occasion
                s'est présentée de partir en Indonésie, je n'ai pas réfléchi
                deux secondes. Ce qui devait être un surf trip s'est transformé
                en quelque chose de bien plus grand.
              </p>
              <p>
                Aujourd'hui j'essaie de capturer ces moments — les sessions
                entre potes, la lumière du matin sur l'eau, les vagues parfaites
                de l'archipel indonésien. Un ancien skieur grenoblois qui a
                troqué la neige pour les tropiques, appareil photo à la main.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 py-6 border-y border-border/50">
              <div>
                <h3 className="font-bold text-foreground text-xl mb-1">1 an</h3>
                <p className="text-sm text-muted-foreground">D'expérience</p>
              </div>
              <div>
                <h3 className="font-bold text-foreground text-xl mb-1">
                  Billabong
                </h3>
                <p className="text-sm text-muted-foreground">Ambassadeur</p>
              </div>
              <div>
                <h3 className="font-bold text-foreground text-xl mb-1">
                  Grenoble
                </h3>
                <p className="text-sm text-muted-foreground">
                  Originaire des Alpes
                </p>
              </div>
              <div>
                <h3 className="font-bold text-foreground text-xl mb-1">
                  Indonésie
                </h3>
                <p className="text-sm text-muted-foreground">Basé à Bali</p>
              </div>
            </div>

            <div className="flex gap-4">
              <Link href="/contact">
                <Button size="lg" className="rounded-full px-8">
                  Travaillons ensemble
                </Button>
              </Link>
              <Link href="/gallery">
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-full px-8"
                >
                  Voir le portfolio
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
