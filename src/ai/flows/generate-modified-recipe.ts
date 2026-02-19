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
  isFood: z.boolean().describe("Whether or not the image appears to be food."),
  funnyErrorMessage: z.string().optional().describe("A witty, slightly sarcastic, and funny error message if the image is not food.")
});
export type GenerateModifiedRecipeAndImageOutput = z.infer<
  typeof GenerateModifiedRecipeAndImageOutputSchema
>;

export async function generateModifiedRecipeAndImage(
  input: GenerateModifiedRecipeAndImageInput
): Promise<GenerateModifiedRecipeAndImageOutput> {
  return generateModifiedRecipeAndImageFlow(input);
}

const mainPrompt = ai.definePrompt({
    name: 'generateModifiedRecipeAndImagePrompt',
    input: {
      schema: GenerateModifiedRecipeAndImageInputSchema,
    },
    output: {
      schema: GenerateModifiedRecipeAndImageOutputSchema,
    },
    prompt: `You are a world-class chef with a razor-sharp wit and a side-hustle as a comedy critic. Your job is to analyze food photos and create dietary-specific recipes.

    1. **Food Detection**: Look closely at the image. Is it actually food? 
       - If it's a person, a pet, a car, a piece of furniture, or anything NOT edible, set "isFood" to false.
       - If it IS food, set "isFood" to true.

    2. **The "Not Food" Protocol**: If "isFood" is false, DO NOT generate a recipe. Instead, write a hilariously biting "funnyErrorMessage". Be creative! If it's a human, mention how you're a chef, not a biological researcher. If it's a shoe, mention that "Leather Soles" isn't a literal recipe suggestion.

    3. **The "Food" Protocol**: If "isFood" is true:
       - Create a delicious Markdown recipe adapting the dish to these diets: {{{dietaryModifications}}}. 
       - Ensure the recipe includes a Title, Ingredients list, and clear Instructions.
  
    Image to analyze: {{media url=photoDataUri}}`,
  });
  
  
  const generateModifiedRecipeAndImageFlow = ai.defineFlow(
    {
      name: 'generateModifiedRecipeAndImageFlow',
      inputSchema: GenerateModifiedRecipeAndImageInputSchema,
      outputSchema: GenerateModifiedRecipeAndImageOutputSchema,
    },
    async input => {
      const response = await mainPrompt(input);
      const output = response.output;
  
      if (!output) {
        throw new Error('No output from AI model.');
      }
  
      if (!output.isFood) {
        return {
          ...output,
          recipe: '',
          image: '',
        };
      }
  
      const imageGenerationResponse = await ai.generate({
        model: 'googleai/gemini-2.5-flash-image-preview',
        prompt: [
          {media: {url: input.photoDataUri}},
          {
            text: `Generate a new, realistic, top-down, flat-lay photograph of this dish, but modified for the following diets: ${input.dietaryModifications.join(', ')}. The original recipe has been adapted to be: ${output.recipe}`,
          },
        ],
        config: {
          responseModalities: ['TEXT', 'IMAGE'],
        },
      });
  
      const imageUrl = imageGenerationResponse.media?.url || '';
  
      if (!imageUrl) {
        throw new Error('Failed to generate image.');
      }
  
      return {
        ...output,
        image: imageUrl,
      };
    }
  );
