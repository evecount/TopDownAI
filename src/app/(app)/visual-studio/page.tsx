'use client';

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Wand2, Image as ImageIcon, Share2, Save, Camera, ScanLine, RotateCcw } from 'lucide-react';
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

    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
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
    }, []); // Empty dependency array to prevent infinite loops
    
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
    };

    return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">AI Recipe Studio</h1>
        <p className="text-muted-foreground">
          Scan a dish, choose your diet, and watch the magic happen.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* INPUT COLUMN */}
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">1. Scan a Dish</CardTitle>
                <CardDescription>Point your camera at a top-down view of your food.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="relative w-full aspect-video rounded-lg bg-muted overflow-hidden flex items-center justify-center">
                    <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                    <canvas ref={canvasRef} className="hidden" />
                    
                    {hasCameraPermission === false && (
                         <div className="text-center text-muted-foreground p-4">
                            <Camera className="mx-auto h-12 w-12" />
                            <p className="mt-2 font-semibold">Camera Access Required</p>
                            <p className="text-sm">Please allow camera access in your browser to continue.</p>
                        </div>
                    )}
                    {hasCameraPermission === true && !isLoading && !resultRecipe && !funnyError && <div className="absolute inset-0 scanner-animation"></div>}
                </div>

                {capturedImageDataUri && (
                    <div className="mt-4 flex items-center justify-between">
                        <div>
                            <h3 className="font-semibold text-sm mb-2">Last Scan:</h3>
                            <div className="relative w-20 h-20 rounded-md overflow-hidden border-2 border-primary">
                                <Image src={capturedImageDataUri} alt="Captured preview" fill className="object-cover" />
                            </div>
                        </div>
                        {(resultRecipe || funnyError) && (
                            <Button variant="outline" size="sm" onClick={handleReset}>
                                <RotateCcw className="mr-2 h-4 w-4" />
                                New Scan
                            </Button>
                        )}
                    </div>
                )}
                
                 <div className="mt-6 space-y-4">
                    <h3 className="font-semibold font-headline">2. Choose Modifications</h3>
                    <div className="space-y-2">
                        {dietaryOptions.map(diet => (
                            <div key={diet.id} className="flex items-center space-x-2">
                                <Checkbox id={diet.id} onCheckedChange={() => handleDietChange(diet.id)} />
                                <Label htmlFor={diet.id} className="cursor-pointer">{diet.label}</Label>
                            </div>
                        ))}
                    </div>
                </div>
                <Button onClick={handleCaptureAndGenerate} disabled={hasCameraPermission !== true || isLoading || selectedDiets.length === 0} className="w-full mt-6">
                    <ScanLine className="mr-2 h-4 w-4" />
                    {isLoading ? 'Processing Scan...' : 'Scan & Generate'}
                </Button>
            </CardContent>
        </Card>
        
        {/* OUTPUT COLUMN */}
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">3. AI-Generated Result</CardTitle>
                <CardDescription>Your new recipe and image will appear here.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-6">
                    {funnyError ? (
                         <Alert variant="destructive" className="bg-destructive/10 border-destructive/20">
                            <AlertTitle className="text-lg font-headline">🚨 Not Food Detected!</AlertTitle>
                            <AlertDescription className="text-base italic">
                                "{funnyError}"
                            </AlertDescription>
                        </Alert>
                    ) : (
                        <>
                            <div>
                                <h4 className="font-semibold mb-2 text-sm uppercase tracking-wider text-muted-foreground">Generated Image</h4>
                                <div className="aspect-video w-full rounded-lg bg-muted/50 flex items-center justify-center relative overflow-hidden border">
                                    {isLoading ? (
                                        <Skeleton className="w-full h-full" />
                                    ) : resultImage ? (
                                        <Image src={resultImage} alt="AI Generated Flat-Lay" fill className="object-cover" data-ai-hint="food flatlay"/>
                                    ) : (
                                        <div className="text-center text-muted-foreground">
                                            <ImageIcon className="mx-auto h-12 w-12 opacity-20" />
                                            <p className="text-xs">Image will be displayed here</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-2 text-sm uppercase tracking-wider text-muted-foreground">Generated Recipe</h4>
                                <div className="h-80 w-full rounded-lg bg-muted/50 p-4 overflow-y-auto border shadow-inner">
                                {isLoading && !resultRecipe ? (
                                        <div className="space-y-4">
                                            <Skeleton className="h-4 w-1/3" />
                                            <Skeleton className="h-4 w-3/4" />
                                            <Skeleton className="h-4 w-full" />
                                            <Skeleton className="h-4 w-full" />
                                            <Skeleton className="h-4 w-1/2" />
                                        </div>
                                ) : resultRecipe ? (
                                        <article className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap">{resultRecipe}</article>
                                ) : (
                                    <div className="text-center text-muted-foreground pt-12">
                                            <p className="text-xs">Recipe will be displayed here</p>
                                        </div>
                                )}
                                </div>
                            </div>
                        </>
                    )}
                </div>
                 <div className="flex gap-4 mt-6">
                     <Button disabled={!resultRecipe} className="w-full">
                        <Save className="mr-2 h-4 w-4"/>
                        Save
                    </Button>
                    <Button disabled={!resultRecipe} variant="outline" className="w-full">
                        <Share2 className="mr-2 h-4 w-4"/>
                        Share
                    </Button>
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
