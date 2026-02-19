import { Instagram, Twitter, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t border-border py-12 mt-auto">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-display font-bold">KAINOA<span className="text-primary">.</span></h3>
            <p className="text-sm text-muted-foreground mt-2">Capturing the soul of the Indonesian surf.</p>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors hover:-translate-y-1 transform duration-200">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors hover:-translate-y-1 transform duration-200">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="mailto:hello@kainoa.photo" className="text-muted-foreground hover:text-primary transition-colors hover:-translate-y-1 transform duration-200">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
        <div className="border-t border-border/50 mt-8 pt-8 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Kainoa Photography. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
