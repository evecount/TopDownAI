'use server';

/**
 * @fileOverview Generates multiple descriptions for a menu item based on a short description.
 *
 * - generateMenuDescriptions - A function that generates menu descriptions.
 * - GenerateMenuDescriptionsInput - The input type for the generateMenuDescriptions function.
 * - GenerateMenuDescriptionsOutput - The return type for the generateMenuDescriptions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMenuDescriptionsInputSchema = z.object({
  dishDescription: z
    .string()
    .describe('A short description of the dish for which menu descriptions are to be generated.'),
  numberOfDescriptions: z
    .number()
    .min(1)
    .max(5)
    .default(3)
    .describe('The number of menu descriptions to generate. Must be between 1 and 5.'),
});

export type GenerateMenuDescriptionsInput = z.infer<
  typeof GenerateMenuDescriptionsInputSchema
>;

const GenerateMenuDescriptionsOutputSchema = z.object({
  menuDescriptions: z
    .array(z.string())
    .describe('An array of generated menu descriptions.'),
});

export type GenerateMenuDescriptionsOutput = z.infer<
  typeof GenerateMenuDescriptionsOutputSchema
>;

export async function generateMenuDescriptions(
  input: GenerateMenuDescriptionsInput
): Promise<GenerateMenuDescriptionsOutput> {
  return generateMenuDescriptionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMenuDescriptionsPrompt',
  input: {
    schema: GenerateMenuDescriptionsInputSchema,
  },
  output: {
    schema: GenerateMenuDescriptionsOutputSchema,
  },
  prompt: `You are a creative copywriter specializing in writing enticing menu descriptions for the food and beverage industry.  You are an expert at SEO optimization.

  Generate multiple unique and engaging menu descriptions for the following dish, optimized for search engines.  The number of descriptions to generate is dictated by numberOfDescriptions, and it should be put into the menuDescriptions array.

  Dish Description: {{{dishDescription}}}
  Number of Descriptions: {{{numberOfDescriptions}}}
  `
});

const generateMenuDescriptionsFlow = ai.defineFlow(
  {
    name: 'generateMenuDescriptionsFlow',
    inputSchema: GenerateMenuDescriptionsInputSchema,
    outputSchema: GenerateMenuDescriptionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
