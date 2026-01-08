
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Camera, ScanLine } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const galleryImages = PlaceHolderImages.filter(p => p.id.startsWith('asset-image-') || p.id === 'visual-studio-output');

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <Camera className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-headline text-lg font-bold">TopDownAI</span>
          </Link>
          <Button asChild>
            <Link href="/dashboard">
              Get Started <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </header>

      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
                <div className="space-y-4">
                  <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline">
                    Scan, Modify, and Create Recipes with AI
                  </h1>
                  <p className="max-w-[700px] text-muted-foreground md:text-xl">
                    Our AI-powered tools transform your food photos into new recipes and professional flat-lays based on your dietary needs. Elevate your cooking effortlessly.
                  </p>
                   <div className="mt-8">
                      <Button size="lg" asChild>
                        <Link href="/visual-studio">
                          Try the AI Studio
                        </Link>
                      </Button>
                    </div>
                </div>
                 <div className="flex justify-center">
                    <Link href="/visual-studio" className="relative w-80 h-80 group">
                        <div className="absolute inset-0 rounded-full border-4 border-dashed border-muted group-hover:border-primary transition-all duration-300 group-hover:scale-105 group-hover:rotate-6"></div>
                        <div className="absolute inset-4 rounded-full bg-muted/50 flex items-center justify-center scanner-animation-container overflow-hidden">
                             <div className="absolute inset-0 scanner-animation"></div>
                             <div className="text-center text-primary z-10">
                                <ScanLine className="mx-auto h-24 w-24 opacity-80" />
                                <p className="mt-4 font-bold text-xl uppercase tracking-widest">Scan Dish</p>
                             </div>
                        </div>
                    </Link>
                </div>
            </div>
          </div>
        </section>

        <section className="w-full pb-12 md:pb-24 lg:pb-32 bg-muted/50">
            <div className="container px-4 md:px-6">
                <h2 className="text-3xl font-bold tracking-tighter text-center mb-8 font-headline">Inspiration Gallery</h2>
                 <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {galleryImages.map((image, index) => (
                        <div key={image.id} className="relative aspect-square overflow-hidden rounded-lg">
                            <Image 
                                src={image.imageUrl}
                                alt={image.description}
                                fill
                                className="object-cover transition-transform duration-300 hover:scale-105"
                                data-ai-hint={image.imageHint}
                            />
                        </div>
                    ))}
                 </div>
            </div>
        </section>

      </main>

      <footer className="border-t">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6 text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} TopDownAI. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-foreground">Privacy Policy</Link>
            <Link href="#" className="hover:text-foreground">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
