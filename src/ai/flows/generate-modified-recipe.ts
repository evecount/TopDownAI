'use server';

/**
 * @fileOverview Generates a new recipe and image from a user's food photo and dietary modifications.
 *
 * - generateModifiedRecipeAndImage - A function that handles the recipe and image generation.
 * - GenerateModifiedRecipeAndImageInput - The input type for the function.
 * - GenerateModifiedRecipeAndImageOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateModifiedRecipeAndImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a food dish, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  dietaryModifications: z
    .array(z.string())
    .describe('An array of dietary modifications to apply, e.g., ["keto", "celiac"].'),
});
export type GenerateModifiedRecipeAndImageInput = z.infer<
  typeof GenerateModifiedRecipeAndImageInputSchema
>;

const GenerateModifiedRecipeAndImageOutputSchema = z.object({
  recipe: z.string().describe('The detailed recipe for the modified dish, formatted in Markdown.'),
  image: z
    .string()
    .describe(
      "A new top-down flat-lay image of the modified dish, as a data URI that must include a MIME type and use Base64 encoding."
    ),
});
export type GenerateModifiedRecipeAndImageOutput = z.infer<
  typeof GenerateModifiedRecipeAndImageOutputSchema
>;

export async function generateModifiedRecipeAndImage(
  input: GenerateModifiedRecipeAndImageInput
): Promise<GenerateModifiedRecipeAndImageOutput> {
  return generateModifiedRecipeAndImageFlow(input);
}

const recipePrompt = ai.definePrompt({
  name: 'generateModifiedRecipePrompt',
  input: {
    schema: GenerateModifiedRecipeAndImageInputSchema
  },
  output: {
    schema: z.object({
        recipe: z.string().describe('The detailed recipe for the modified dish, formatted in Markdown with ingredients and steps.')
    })
  },
  prompt: `You are an expert chef who specializes in adapting recipes for various dietary needs.

  Analyze the provided image of a food dish. Based on the image and the required dietary modifications, create a new recipe.
  
  The dietary modifications are: {{{dietaryModifications}}}.
  
  Your generated recipe should be:
  1. For the dish you see in the image, but adapted to fit the dietary requirements.
  2. Formatted clearly in Markdown with a title, a list of ingredients, and numbered steps for the instructions.
  3. Delicious and practical.
  
  Image of the dish: {{media url=photoDataUri}}`,
});

const imagePrompt = ai.definePrompt({
    name: 'generateModifiedImagePrompt',
    input: {
        schema: GenerateModifiedRecipeAndImageInputSchema
    },
    output: {
        schema: z.object({
            image: z.string().describe("A new top-down flat-lay image of the modified dish, as a data URI.")
        })
    },
    prompt: `Based on the provided image of a food dish and the specified dietary modifications, generate a new, realistic, top-down, flat-lay photograph of the modified dish.
    
    Dietary modifications: {{{dietaryModifications}}}.
    
    The new image should look like a professional food photograph.
    
    Original Image: {{media url=photoDataUri}}`,
});


const generateModifiedRecipeAndImageFlow = ai.defineFlow(
  {
    name: 'generateModifiedRecipeAndImageFlow',
    inputSchema: GenerateModifiedRecipeAndImageInputSchema,
    outputSchema: GenerateModifiedRecipeAndImageOutputSchema,
  },
  async input => {
    // Run recipe and image generation in parallel
    const [recipeResponse, imageGenerationResponse] = await Promise.all([
      recipePrompt(input),
      ai.generate({
        model: 'googleai/gemini-2.5-flash-image-preview',
        prompt: [
          { media: { url: input.photoDataUri } },
          { text: `Generate a new, realistic, top-down, flat-lay photograph of this dish, but modified for the following diets: ${input.dietaryModifications.join(', ')}.` }
        ],
        config: {
          responseModalities: ['TEXT', 'IMAGE'],
        },
      })
    ]);

    const recipe = recipeResponse.output?.recipe || '';
    const imageUrl = imageGenerationResponse.media?.url || '';

    if (!recipe || !imageUrl) {
        throw new Error('Failed to generate recipe or image.');
    }

    return {
      recipe,
      image: imageUrl,
    };
  }
);
