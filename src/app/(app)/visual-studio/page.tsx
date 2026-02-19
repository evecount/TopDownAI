'use client';

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Wand2, Image as ImageIcon, Share2, Save, Camera, ScanLine, RotateCcw, Trophy, Star, Zap, Terminal, FileJson, CheckCircle2, Database } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { Skeleton } from '@/components/ui/skeleton';
import { generateModifiedRecipeAndImage } from '@/ai/flows/generate-modified-recipe';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const dietaryOptions = [
  { id: 'keto', label: 'Keto' },
  { id: 'diabetic', label: 'Diabetic-Friendly' },
  { id: 'celiac', label: 'Celiac-Friendly (Gluten-Free)' },
];

export default function VisualStudioPage() {
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
    const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
    const [capturedImageDataUri, setCapturedImageDataUri] = useState<string | null>(null);
    const [selectedDiets, setSelectedDiets] = useState<string[]>([]);
    
    const [resultImage, setResultImage] = useState<string | null>(null);
    const [resultRecipe, setResultRecipe] = useState<string | null>(null);
    const [funnyError, setFunnyError] = useState<string | null>(null);
    const [signalId, setSignalId] = useState<string>('');

    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        setSignalId(Math.random().toString(36).substring(7).toUpperCase());

        const getCameraPermission = async () => {
          try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
            setHasCameraPermission(true);
    
            if (videoRef.current) {
              videoRef.current.srcObject = stream;
            }
          } catch (error) {
            console.error('Error accessing camera:', error);
            setHasCameraPermission(false);
          }
        };
    
        getCameraPermission();

        return () => {
            if (videoRef.current && videoRef.current.srcObject) {
                const stream = videoRef.current.srcObject as MediaStream;
                stream.getTracks().forEach(track => track.stop());
            }
        }
    }, []);
    
    const handleDietChange = (dietId: string) => {
        setSelectedDiets(prev => 
            prev.includes(dietId) ? prev.filter(d => d !== dietId) : [...prev, dietId]
        );
    }

    const handleCaptureAndGenerate = async () => {
        if (!videoRef.current || !canvasRef.current) {
             toast({
                variant: 'destructive',
                title: 'Camera not ready',
                description: 'The camera is not available or ready yet.',
            });
            return;
        }

        if (selectedDiets.length === 0) {
             toast({
                variant: 'destructive',
                title: 'No modifications selected',
                description: 'Please select at least one dietary modification.',
            });
            return;
        }

        const video = videoRef.current;
        const canvas = canvasRef.current;
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const context = canvas.getContext('2d');
        if (context) {
            context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
            const dataUri = canvas.toDataURL('image/jpeg');
            setCapturedImageDataUri(dataUri);

            setIsLoading(true);
            setResultImage(null);
            setResultRecipe(null);
            setFunnyError(null);

            try {
                const result = await generateModifiedRecipeAndImage({
                    photoDataUri: dataUri,
                    dietaryModifications: selectedDiets,
                });
                
                if (!result.isFood) {
                    setFunnyError(result.funnyErrorMessage || "I'm a chef, not a wizard! Try scanning actual food.");
                    toast({
                        variant: "destructive",
                        title: "Scan Failed",
                        description: "Check the result panel for details!",
                    });
                } else {
                    setResultImage(result.image);
                    setResultRecipe(result.recipe);
                    toast({
                        title: "Node Captured Successfully",
                        description: "Data signal has been structured and labeled.",
                    });
                }

            } catch (error) {
                console.error("Failed to generate recipe and image:", error);
                toast({
                    variant: 'destructive',
                    title: 'Generation Failed',
                    description: 'There was an error generating the recipe and image. Please try again.',
                });
            } finally {
                setIsLoading(false);
            }
        }
    };

    const handleReset = () => {
        setResultImage(null);
        setResultRecipe(null);
        setFunnyError(null);
        setCapturedImageDataUri(null);
        setSignalId(Math.random().toString(36).substring(7).toUpperCase());
    };

    return (
    <div className="space-y-10 pb-20 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="text-left">
            <h1 className="text-4xl font-bold font-headline tracking-tight">AI Research Studio</h1>
            <p className="text-xl text-muted-foreground mt-2 font-medium">
                Deploy and test high-fidelity visual labeling models on real-world consumption signals.
            </p>
        </div>
        <div className="flex items-center gap-3 bg-primary/10 px-4 py-2 rounded-full border border-primary/20">
            <CheckCircle2 className="w-5 h-5 text-primary" />
            <span className="text-sm font-bold uppercase tracking-widest text-primary">Strategic Intelligence Active</span>
        </div>
      </div>

      <div className="grid gap-12 lg:grid-cols-2">
        {/* INPUT COLUMN - MOBILE MOCKUP */}
        <div className="flex flex-col items-center">
            <div className="relative w-full max-w-[340px] aspect-[9/18.5] bg-sidebar rounded-[3.5rem] border-[10px] border-sidebar-accent shadow-2xl overflow-hidden flex flex-col">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-36 h-8 bg-sidebar-accent rounded-b-2xl z-20"></div>
                
                {/* Mock App UI */}
                <div className="flex-1 bg-background p-6 flex flex-col gap-5 pt-16 text-foreground overflow-y-auto">
                    <div className="flex justify-between items-center mb-1">
                        <div className="space-y-1 text-left">
                            <p className="text-[12px] uppercase font-bold text-muted-foreground tracking-widest">Active Rewards</p>
                            <h3 className="font-headline font-bold text-base leading-tight">Artisan Bakery<br/>Summer Scan</h3>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                            <Zap className="w-5 h-5 text-primary" />
                        </div>
                    </div>

                    {/* Camera Feed Screen */}
                    <div className="relative w-full aspect-square rounded-[2rem] bg-muted overflow-hidden flex items-center justify-center border-2 border-dashed border-primary/30 shadow-inner">
                        <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                        <canvas ref={canvasRef} className="hidden" />
                        
                        {hasCameraPermission === false && (
                            <div className="text-center text-muted-foreground p-6">
                                <Camera className="mx-auto h-12 w-12 opacity-30" />
                                <p className="mt-4 text-[12px] font-bold uppercase tracking-widest">Uplink Offline</p>
                                <p className="text-xs mt-1">Grant camera access to start data capture.</p>
                            </div>
                        )}
                        {hasCameraPermission === true && !isLoading && !resultRecipe && !funnyError && <div className="absolute inset-0 scanner-animation"></div>}
                        
                        {/* Technical Overlay */}
                        <div className="absolute bottom-4 left-4 px-3 py-1 bg-black/70 text-[12px] text-primary font-mono rounded backdrop-blur-md z-10 font-bold uppercase tracking-widest border border-primary/20">
                            ID: {signalId || 'SYNCING...'}
                        </div>
                    </div>

                    {/* Diet Selection UI within Mockup */}
                    <div className="space-y-3">
                        <h4 className="text-[12px] font-bold uppercase tracking-widest text-muted-foreground text-left flex items-center gap-2">
                           <Star className="w-3 h-3 text-primary" /> My Dietary Tags
                        </h4>
                        <div className="grid gap-2">
                            {dietaryOptions.map(diet => (
                                <div key={diet.id} className="flex items-center space-x-3 bg-muted/30 p-2.5 rounded-xl border-2 border-dashed hover:border-primary transition-all cursor-pointer group">
                                    <Checkbox id={diet.id} onCheckedChange={() => handleDietChange(diet.id)} className="h-4 w-4 rounded-full border-primary" />
                                    <Label htmlFor={diet.id} className="text-[13px] cursor-pointer font-bold uppercase tracking-tight group-hover:text-primary transition-colors">{diet.label}</Label>
                                </div>
                            ))}
                        </div>
                    </div>

                    <Button onClick={handleCaptureAndGenerate} disabled={hasCameraPermission !== true || isLoading || selectedDiets.length === 0} className="w-full h-12 rounded-2xl shadow-2xl shadow-primary/30 text-[11px] font-bold uppercase tracking-widest px-2 whitespace-nowrap">
                        <ScanLine className="mr-2 h-4 w-4" />
                        {isLoading ? 'UPLOADING...' : 'SCAN & SUBMIT ENTRY'}
                    </Button>

                    <div className="mt-2 text-center">
                        <p className="text-[12px] font-bold text-muted-foreground uppercase tracking-widest animate-pulse flex items-center justify-center gap-2">
                           <Database className="w-3 h-3" /> Secure Data Encryption Active
                        </p>
                    </div>
                </div>

                {/* Home Indicator */}
                <div className="h-1.5 w-24 bg-muted/40 mx-auto mb-4 rounded-full"></div>
            </div>
            
            {(capturedImageDataUri || resultRecipe || funnyError) && (
                <Button variant="ghost" size="sm" onClick={handleReset} className="mt-6 text-muted-foreground hover:text-primary font-bold uppercase tracking-widest text-[12px]">
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Reset Deployment
                </Button>
            )}
        </div>
        
        {/* OUTPUT COLUMN */}
        <div className="space-y-8">
            <Card className="border-4 shadow-xl overflow-hidden">
                <CardHeader className="bg-muted/10 border-b p-8 text-left">
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="font-headline text-2xl">Resultant Data Product</CardTitle>
                            <CardDescription className="text-lg font-medium">Synthetic imagery and structured signals ready for export.</CardDescription>
                        </div>
                        <Badge variant="outline" className="px-3 py-1 text-xs font-bold uppercase tracking-widest">Product V1.0</Badge>
                    </div>
                </CardHeader>
                <CardContent className="p-8 space-y-8">
                    {funnyError ? (
                         <Alert variant="destructive" className="bg-destructive/5 border-destructive/20 border-2">
                            <AlertTitle className="text-xl font-headline font-bold">🚨 Logic Gap Detected</AlertTitle>
                            <AlertDescription className="text-lg italic font-medium mt-2 leading-relaxed text-left">
                                "{funnyError}"
                            </AlertDescription>
                        </Alert>
                    ) : (
                        <>
                            <div className="space-y-4">
                                <h4 className="font-bold text-[12px] uppercase tracking-widest text-muted-foreground flex justify-between items-center">
                                    <span className="flex items-center gap-2"><ImageIcon className="w-4 h-4" /> Synthetic R&D Prototype</span>
                                    {resultImage && <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded">VERIFIED_NODE</span>}
                                </h4>
                                <div className="aspect-[16/10] w-full rounded-2xl bg-muted/20 flex items-center justify-center relative overflow-hidden border-4 border-dashed border-muted shadow-inner text-left">
                                    {isLoading ? (
                                        <Skeleton className="w-full h-full" />
                                    ) : resultImage ? (
                                        <Image src={resultImage} alt="AI Generated Prototype" fill className="object-cover" data-ai-hint="food flatlay"/>
                                    ) : (
                                        <div className="text-center text-muted-foreground p-10">
                                            <ImageIcon className="mx-auto h-20 w-20 opacity-10 mb-4" />
                                            <p className="text-[12px] uppercase font-bold tracking-widest max-w-[200px] mx-auto opacity-40">Capture a node to generate a synthetic variant.</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h4 className="font-bold text-[12px] uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                                    <FileJson className="w-4 h-4" /> Structured Labeling Object
                                </h4>
                                <div className="h-96 w-full rounded-2xl bg-black p-6 overflow-y-auto border-4 border-black shadow-2xl relative group text-left">
                                    <div className="absolute top-4 right-4 text-xs font-mono text-green-500/50 uppercase tracking-widest font-bold">JSON_OUTPUT</div>
                                    {isLoading && !resultRecipe ? (
                                            <div className="space-y-6">
                                                <Skeleton className="h-5 w-1/3 bg-muted/20" />
                                                <Skeleton className="h-5 w-3/4 bg-muted/20" />
                                                <Skeleton className="h-5 w-full bg-muted/20" />
                                                <Skeleton className="h-5 w-1/2 bg-muted/20" />
                                            </div>
                                    ) : resultRecipe ? (
                                            <div className="font-mono text-[13px] text-green-500/90 leading-relaxed">
                                                <div className="text-muted-foreground/50 italic mb-4">// TELEMETRY_SUCCESS: Signal parsed into research weights</div>
                                                <article className="prose prose-sm prose-invert max-w-none whitespace-pre-wrap font-mono text-[13px]">{resultRecipe}</article>
                                            </div>
                                    ) : (
                                        <div className="flex flex-col items-center justify-center h-full text-muted-foreground/30 text-center space-y-4">
                                            <Terminal className="w-16 h-16 opacity-10" />
                                            <p className="text-[12px] uppercase font-bold tracking-[0.3em]">Awaiting Uplink Stream</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </>
                    )}
                </CardContent>
                <CardFooter className="bg-muted/10 p-8 pt-0 border-t flex flex-col sm:flex-row gap-4 mt-8">
                     <Button size="lg" disabled={!resultRecipe} className="w-full h-16 font-bold uppercase tracking-widest shadow-2xl shadow-primary/20 text-lg">
                        <Save className="mr-3 h-6 w-6"/>
                        Archive Node
                    </Button>
                    <Button size="lg" disabled={!resultRecipe} variant="outline" className="w-full h-16 font-bold uppercase tracking-widest border-2 text-lg">
                        <Share2 className="mr-3 h-6 w-6"/>
                        Export Signal
                    </Button>
                </CardFooter>
            </Card>

            <div className="p-8 rounded-3xl bg-primary/5 border border-primary/20 flex gap-6 items-start text-left">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Star className="w-8 h-8 text-primary" />
                </div>
                <div>
                    <h5 className="text-lg font-bold uppercase tracking-tight text-foreground">Agency-Grade Resale Ready</h5>
                    <p className="text-muted-foreground leading-relaxed font-medium">This high-fidelity signal can be white-labeled and bundled into proprietary research packages for high-margin upsells to CPG retail partners.</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}

