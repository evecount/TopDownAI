
'use client';

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Wand2, Image as ImageIcon, Share2, Save, Camera, ScanLine, RotateCcw, Trophy, Star, Zap } from 'lucide-react';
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
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">AI Research Studio</h1>
        <p className="text-muted-foreground">
          Deploy and test high-fidelity visual labeling models on real-world dishes.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* INPUT COLUMN - MOBILE MOCKUP */}
        <div className="flex flex-col items-center">
            <div className="relative w-full max-w-[320px] aspect-[9/18.5] bg-sidebar rounded-[3rem] border-8 border-sidebar-accent shadow-2xl overflow-hidden flex flex-col">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-sidebar-accent rounded-b-xl z-20"></div>
                
                {/* Mock App UI */}
                <div className="flex-1 bg-background p-5 flex flex-col gap-4 pt-10 text-foreground overflow-y-auto">
                    <div className="flex justify-between items-center mb-2">
                        <div className="space-y-0.5 text-left">
                            <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Deployment Active</p>
                            <h3 className="font-headline font-bold text-sm leading-tight">Artisan Bakery<br/>Data Uplink</h3>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                            <Trophy className="w-4 h-4 text-primary" />
                        </div>
                    </div>

                    {/* Camera Feed Screen */}
                    <div className="relative w-full aspect-square rounded-2xl bg-muted overflow-hidden flex items-center justify-center border">
                        <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                        <canvas ref={canvasRef} className="hidden" />
                        
                        {hasCameraPermission === false && (
                            <div className="text-center text-muted-foreground p-4">
                                <Camera className="mx-auto h-10 w-10 opacity-40" />
                                <p className="mt-2 text-[10px] font-bold uppercase">Uplink Failed</p>
                                <p className="text-[10px]">Camera access required for node capture.</p>
                            </div>
                        )}
                        {hasCameraPermission === true && !isLoading && !resultRecipe && !funnyError && <div className="absolute inset-0 scanner-animation"></div>}
                        
                        {/* Technical Overlay */}
                        <div className="absolute bottom-2 left-2 px-1.5 py-0.5 bg-black/60 text-[8px] text-primary font-mono rounded backdrop-blur-md z-10">
                            LIVE_SIGNAL_ID: {signalId || 'INITIALIZING...'}
                        </div>
                    </div>

                    {/* Diet Selection UI within Mockup */}
                    <div className="space-y-3">
                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground text-left">Research Parameters</h4>
                        <div className="grid gap-2">
                            {dietaryOptions.map(diet => (
                                <div key={diet.id} className="flex items-center space-x-2 bg-muted/30 p-2 rounded-lg border border-dashed hover:border-primary transition-colors">
                                    <Checkbox id={diet.id} onCheckedChange={() => handleDietChange(diet.id)} className="h-3 w-3" />
                                    <Label htmlFor={diet.id} className="text-[12px] cursor-pointer font-medium">{diet.label}</Label>
                                </div>
                            ))}
                        </div>
                    </div>

                    <Button onClick={handleCaptureAndGenerate} disabled={hasCameraPermission !== true || isLoading || selectedDiets.length === 0} className="w-full h-11 rounded-xl shadow-lg shadow-primary/20">
                        <ScanLine className="mr-2 h-4 w-4" />
                        <span className="text-xs font-bold uppercase tracking-widest">{isLoading ? 'Processing...' : 'Capture Node'}</span>
                    </Button>

                    <div className="mt-2 text-center">
                         <div className="flex flex-col items-center gap-1">
                            <Zap className="w-3 h-3 text-primary animate-pulse" />
                            <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-tighter">Real-Time Data Encryption Enabled</p>
                        </div>
                    </div>
                </div>

                {/* Home Indicator */}
                <div className="h-1 w-20 bg-muted mx-auto mb-2 rounded-full"></div>
            </div>
            
            {(capturedImageDataUri || resultRecipe || funnyError) && (
                <Button variant="ghost" size="sm" onClick={handleReset} className="mt-4 text-muted-foreground hover:text-primary">
                    <RotateCcw className="mr-2 h-3 w-3" />
                    Reset Deployment
                </Button>
            )}
        </div>
        
        {/* OUTPUT COLUMN */}
        <Card className="h-fit border-2">
            <CardHeader>
                <CardTitle className="font-headline">3. AI-Generated Result</CardTitle>
                <CardDescription>Review the structured data and synthetic imagery generated from the visual node.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-6">
                    {funnyError ? (
                         <Alert variant="destructive" className="bg-destructive/10 border-destructive/20">
                            <AlertTitle className="text-lg font-headline">🚨 Validation Error</AlertTitle>
                            <AlertDescription className="text-base italic">
                                "{funnyError}"
                            </AlertDescription>
                        </Alert>
                    ) : (
                        <>
                            <div>
                                <h4 className="font-bold mb-2 text-sm uppercase tracking-widest text-muted-foreground flex justify-between">
                                    <span>Synthetic Variant</span>
                                    {resultImage && <span className="text-[10px] font-mono text-primary">NODE_VERIFIED</span>}
                                </h4>
                                <div className="aspect-video w-full rounded-lg bg-muted/50 flex items-center justify-center relative overflow-hidden border">
                                    {isLoading ? (
                                        <Skeleton className="w-full h-full" />
                                    ) : resultImage ? (
                                        <Image src={resultImage} alt="AI Generated Flat-Lay" fill className="object-cover" data-ai-hint="food flatlay"/>
                                    ) : (
                                        <div className="text-center text-muted-foreground">
                                            <ImageIcon className="mx-auto h-12 w-12 opacity-20" />
                                            <p className="text-xs uppercase font-bold tracking-widest">Uplink results will appear here</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div>
                                <h4 className="font-bold mb-2 text-sm uppercase tracking-widest text-muted-foreground">Structured Labeling Data</h4>
                                <div className="h-80 w-full rounded-lg bg-black p-4 overflow-y-auto border shadow-inner">
                                {isLoading && !resultRecipe ? (
                                        <div className="space-y-4">
                                            <Skeleton className="h-4 w-1/3 bg-muted/20" />
                                            <Skeleton className="h-4 w-3/4 bg-muted/20" />
                                            <Skeleton className="h-4 w-full bg-muted/20" />
                                            <Skeleton className="h-4 w-full bg-muted/20" />
                                            <Skeleton className="h-4 w-1/2 bg-muted/20" />
                                        </div>
                                ) : resultRecipe ? (
                                        <div className="font-mono text-[11px] text-green-500/90 leading-relaxed">
                                            <div className="text-muted-foreground italic mb-2">// NODE_SIGNAL_RESPONSE_V1</div>
                                            <article className="prose prose-sm prose-invert max-w-none whitespace-pre-wrap font-mono">{resultRecipe}</article>
                                        </div>
                                ) : (
                                    <div className="text-center text-muted-foreground pt-12">
                                            <p className="text-[10px] uppercase font-bold tracking-[0.2em]">Awaiting JSON Telemetry</p>
                                        </div>
                                )}
                                </div>
                            </div>
                        </>
                    )}
                </div>
                 <div className="flex gap-4 mt-6">
                     <Button disabled={!resultRecipe} className="w-full h-12 font-bold uppercase tracking-widest">
                        <Save className="mr-2 h-4 w-4"/>
                        Archive Node
                    </Button>
                    <Button disabled={!resultRecipe} variant="outline" className="w-full h-12 font-bold uppercase tracking-widest">
                        <Share2 className="mr-2 h-4 w-4"/>
                        Export Signal
                    </Button>
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
