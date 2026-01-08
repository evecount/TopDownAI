'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UploadCloud, Wand2, Image as ImageIcon, Share2, Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { Skeleton } from '@/components/ui/skeleton';
import { generateModifiedRecipeAndImage } from '@/ai/flows/generate-modified-recipe';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

const dietaryOptions = [
  { id: 'keto', label: 'Keto' },
  { id: 'diabetic', label: 'Diabetic-Friendly' },
  { id: 'celiac', label: 'Celiac-Friendly (Gluten-Free)' },
];

export default function VisualStudioPage() {
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    const [uploadedFileDataUri, setUploadedFileDataUri] = useState<string | null>(null);
    const [selectedDiets, setSelectedDiets] = useState<string[]>([]);
    
    const [resultImage, setResultImage] = useState<string | null>(null);
    const [resultRecipe, setResultRecipe] = useState<string | null>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setUploadedFile(file);
            setResultImage(null);
            setResultRecipe(null);
            
            const reader = new FileReader();
            reader.onload = (loadEvent) => {
                setUploadedFileDataUri(loadEvent.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    };
    
    const handleDietChange = (dietId: string) => {
        setSelectedDiets(prev => 
            prev.includes(dietId) ? prev.filter(d => d !== dietId) : [...prev, dietId]
        );
    }

    const handleGenerate = async () => {
        if (!uploadedFileDataUri) {
            toast({
                variant: 'destructive',
                title: 'No file selected',
                description: 'Please upload an image first.',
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

        setIsLoading(true);
        setResultImage(null);
        setResultRecipe(null);

        try {
            const result = await generateModifiedRecipeAndImage({
                photoDataUri: uploadedFileDataUri,
                dietaryModifications: selectedDiets,
            });
            setResultImage(result.image);
            setResultRecipe(result.recipe);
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
    };

    return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">AI Recipe Studio</h1>
        <p className="text-muted-foreground">
          Transform a photo of a dish into a new recipe and image based on your dietary needs.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* INPUT COLUMN */}
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">1. Start with a Photo</CardTitle>
                <CardDescription>Upload a top-down photo of a dish.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex items-center justify-center w-full">
                    <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-muted/50 hover:bg-muted">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center">
                            {uploadedFile ? (
                                <>
                                    <div className="relative w-32 h-32 mb-2 rounded-md overflow-hidden">
                                        <Image src={URL.createObjectURL(uploadedFile)} alt="Uploaded preview" fill className="object-cover" />
                                    </div>
                                    <p className="mb-1 text-sm text-foreground"><span className="font-semibold">{uploadedFile.name}</span></p>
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
                <Button onClick={handleGenerate} disabled={!uploadedFile || isLoading || selectedDiets.length === 0} className="w-full mt-6">
                    <Wand2 className="mr-2 h-4 w-4" />
                    {isLoading ? 'Generating...' : 'Generate Recipe & Image'}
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
                    <div>
                        <h4 className="font-semibold mb-2">Generated Image</h4>
                        <div className="aspect-video w-full rounded-lg bg-muted/50 flex items-center justify-center relative overflow-hidden">
                            {isLoading ? (
                                <Skeleton className="w-full h-full" />
                            ) : resultImage ? (
                                <Image src={resultImage} alt="AI Generated Flat-Lay" fill className="object-cover" data-ai-hint="food flatlay"/>
                            ) : (
                                <div className="text-center text-muted-foreground">
                                    <ImageIcon className="mx-auto h-12 w-12" />
                                    <p>Image will be displayed here</p>
                                </div>
                            )}
                        </div>
                    </div>
                     <div>
                        <h4 className="font-semibold mb-2">Generated Recipe</h4>
                        <div className="h-80 w-full rounded-lg bg-muted/50 p-4 overflow-y-auto">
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
                                    <p>Recipe will be displayed here</p>
                                </div>
                           )}
                        </div>
                    </div>
                </div>
                 <div className="flex gap-4 mt-6">
                     <Button disabled={!resultRecipe} className="w-full">
                        <Save className="mr-2 h-4 w-4"/>
                        Save Recipe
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
