'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { generateInitialBlogDraft } from '@/ai/flows/generate-initial-blog-draft';
import { generateMenuDescriptions } from '@/ai/flows/generate-menu-descriptions';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { Wand2 } from 'lucide-react';

const blogFormSchema = z.object({
  prompt: z.string().min(10, {
    message: 'Prompt must be at least 10 characters.',
  }),
});

const menuFormSchema = z.object({
  dishDescription: z.string().min(5, {
    message: 'Description must be at least 5 characters.',
  }),
  numberOfDescriptions: z.number().min(1).max(5).default(3),
});

export default function CopyEnginePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Copy Engine</h1>
        <p className="text-muted-foreground">
          Generate SEO-optimized blog posts and menu descriptions with AI.
        </p>
      </div>

      <Tabs defaultValue="blog-post" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="blog-post">Blog Post Generator</TabsTrigger>
          <TabsTrigger value="menu-description">Menu Description Generator</TabsTrigger>
        </TabsList>
        <TabsContent value="blog-post">
          <BlogPostGenerator />
        </TabsContent>
        <TabsContent value="menu-description">
          <MenuDescriptionGenerator />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function BlogPostGenerator() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState('');

  const form = useForm<z.infer<typeof blogFormSchema>>({
    resolver: zodResolver(blogFormSchema),
    defaultValues: {
      prompt: '',
    },
  });

  async function onSubmit(values: z.infer<typeof blogFormSchema>) {
    setIsLoading(true);
    setResult('');
    try {
      const output = await generateInitialBlogDraft(values);
      setResult(output.blogDraft);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'An error occurred.',
        description: 'Failed to generate blog draft. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Generate an Initial Blog Draft</CardTitle>
        <CardDescription>
          Provide a topic, and our AI will write a compelling blog post draft for you.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="prompt"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Blog Post Topic</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'The history of sourdough bread' or 'Top 5 cocktails for a summer party'"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Be as specific or general as you like.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading}>
              <Wand2 className="mr-2 h-4 w-4" />
              {isLoading ? 'Generating...' : 'Generate Draft'}
            </Button>
          </form>
        </Form>
        {(isLoading || result) && (
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-4 font-headline">Generated Draft</h3>
            <Card className="bg-muted/50">
                <CardContent className="pt-6">
                    {isLoading ? (
                        <div className="space-y-4">
                            <Skeleton className="h-4 w-3/4" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-1/2" />
                        </div>
                    ) : (
                        <p className="whitespace-pre-wrap">{result}</p>
                    )}
                </CardContent>
            </Card>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function MenuDescriptionGenerator() {
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
    const [results, setResults] = useState<string[]>([]);
  
    const form = useForm<z.infer<typeof menuFormSchema>>({
      resolver: zodResolver(menuFormSchema),
      defaultValues: {
        dishDescription: '',
        numberOfDescriptions: 3,
      },
    });
  
    async function onSubmit(values: z.infer<typeof menuFormSchema>) {
      setIsLoading(true);
      setResults([]);
      try {
        const output = await generateMenuDescriptions(values);
        setResults(output.menuDescriptions);
      } catch (error) {
        console.error(error);
        toast({
          variant: 'destructive',
          title: 'An error occurred.',
          description: 'Failed to generate menu descriptions. Please try again.',
        });
      } finally {
        setIsLoading(false);
      }
    }
  
    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Generate Menu Descriptions</CardTitle>
          <CardDescription>
            Describe a dish, and our AI will create several enticing, SEO-friendly menu descriptions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="dishDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Dish Description</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 'Spaghetti with meatballs, tomato sauce, and parmesan'" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="numberOfDescriptions"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Number of Descriptions: {field.value}</FormLabel>
                    <FormControl>
                        <Slider
                            min={1}
                            max={5}
                            step={1}
                            defaultValue={[field.value]}
                            onValueChange={(value) => field.onChange(value[0])}
                        />
                    </FormControl>
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                <Wand2 className="mr-2 h-4 w-4" />
                {isLoading ? 'Generating...' : 'Generate Descriptions'}
              </Button>
            </form>
          </Form>
          {(isLoading || results.length > 0) && (
            <div className="mt-8 space-y-4">
              <h3 className="text-lg font-semibold font-headline">Generated Descriptions</h3>
              {isLoading ? (
                Array.from({ length: form.getValues('numberOfDescriptions') }).map((_, i) => (
                    <Card key={i}><CardContent className="p-4 space-y-2"><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-2/3" /></CardContent></Card>
                ))
              ) : (
                results.map((desc, index) => (
                  <Card key={index} className="bg-muted/50">
                    <CardContent className="p-4">
                      <p>{desc}</p>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          )}
        </CardContent>
      </Card>
    );
  }
