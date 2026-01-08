'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UploadCloud, Wand2, Image as ImageIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Skeleton } from '@/components/ui/skeleton';

export default function VisualStudioPage() {
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    const [resultImage, setResultImage] = useState<string | null>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setUploadedFile(file);
            setResultImage(null);
        }
    };

    const handleGenerate = () => {
        if (!uploadedFile) {
            toast({
                variant: 'destructive',
                title: 'No file selected',
                description: 'Please upload an image first.',
            });
            return;
        }
        setIsLoading(true);
        // Simulate AI processing
        setTimeout(() => {
            const outputImage = PlaceHolderImages.find(p => p.id === 'visual-studio-output');
            if (outputImage) {
                setResultImage(outputImage.imageUrl);
            }
            setIsLoading(false);
        }, 2000);
    };

    return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">AI Visual Studio</h1>
        <p className="text-muted-foreground">
          Transform your food photos into professional, top-down flat-lay images.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">1. Upload Your Image</CardTitle>
                <CardDescription>Select a food photo to transform.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex items-center justify-center w-full">
                    <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-muted/50 hover:bg-muted">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            {uploadedFile ? (
                                <>
                                    <ImageIcon className="w-8 h-8 mb-4 text-primary" />
                                    <p className="mb-2 text-sm text-foreground"><span className="font-semibold">{uploadedFile.name}</span></p>
                                    <p className="text-xs text-muted-foreground">Click to change file</p>
                                </>
                            ) : (
                                <>
                                    <UploadCloud className="w-8 h-8 mb-4 text-muted-foreground" />
                                    <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                    <p className="text-xs text-muted-foreground">PNG, JPG or WEBP (MAX. 10MB)</p>
                                </>
                            )}
                        </div>
                        <input id="dropzone-file" type="file" className="hidden" accept="image/png, image/jpeg, image/webp" onChange={handleFileChange} />
                    </label>
                </div>
                <Button onClick={handleGenerate} disabled={!uploadedFile || isLoading} className="w-full mt-6">
                    <Wand2 className="mr-2 h-4 w-4" />
                    {isLoading ? 'Generating...' : 'Generate Flat-Lay'}
                </Button>
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">2. AI-Generated Result</CardTitle>
                <CardDescription>Your professional, top-down image appears here.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="aspect-video w-full rounded-lg bg-muted/50 flex items-center justify-center relative overflow-hidden">
                    {isLoading ? (
                        <Skeleton className="w-full h-full" />
                    ) : resultImage ? (
                        <Image src={resultImage} alt="AI Generated Flat-Lay" fill className="object-cover" data-ai-hint="food flatlay"/>
                    ) : (
                        <div className="text-center text-muted-foreground">
                            <ImageIcon className="mx-auto h-12 w-12" />
                            <p>Your result will be displayed here</p>
                        </div>
                    )}
                </div>
                 <Button disabled={!resultImage} className="w-full mt-6">
                    Download Image
                </Button>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
