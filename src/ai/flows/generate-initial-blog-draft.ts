'use server';

/**
 * @fileOverview Generates an initial draft of a blog post based on a short prompt.
 *
 * - generateInitialBlogDraft - A function that generates the blog draft.
 * - GenerateInitialBlogDraftInput - The input type for the generateInitialBlogDraft function.
 * - GenerateInitialBlogDraftOutput - The return type for the generateInitialBlogDraft function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInitialBlogDraftInputSchema = z.object({
  prompt: z.string().describe('A short prompt describing the topic of the blog post.'),
});
export type GenerateInitialBlogDraftInput = z.infer<
  typeof GenerateInitialBlogDraftInputSchema
>;

const GenerateInitialBlogDraftOutputSchema = z.object({
  blogDraft: z.string().describe('The initial draft of the blog post.'),
});
export type GenerateInitialBlogDraftOutput = z.infer<
  typeof GenerateInitialBlogDraftOutputSchema
>;

export async function generateInitialBlogDraft(
  input: GenerateInitialBlogDraftInput
): Promise<GenerateInitialBlogDraftOutput> {
  return generateInitialBlogDraftFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInitialBlogDraftPrompt',
  input: {schema: GenerateInitialBlogDraftInputSchema},
  output: {schema: GenerateInitialBlogDraftOutputSchema},
  prompt: `You are an expert blog writer specializing in food and beverage topics. Generate an initial draft of a blog post based on the following prompt:\n\nPrompt: {{{prompt}}}`,
});

const generateInitialBlogDraftFlow = ai.defineFlow(
  {
    name: 'generateInitialBlogDraftFlow',
    inputSchema: GenerateInitialBlogDraftInputSchema,
    outputSchema: GenerateInitialBlogDraftOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
