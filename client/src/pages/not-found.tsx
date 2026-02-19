import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md border-border/50 bg-card/50 backdrop-blur-sm">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2 text-destructive items-center justify-center">
            <AlertCircle className="h-12 w-12" />
          </div>

          <h1 className="text-4xl font-display font-bold text-center mb-2">404</h1>
          <p className="mt-2 text-center text-muted-foreground text-lg mb-8">
            Looks like you've drifted too far from the break.
          </p>

          <div className="flex justify-center">
            <Link href="/">
              <Button size="lg" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Shore
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
