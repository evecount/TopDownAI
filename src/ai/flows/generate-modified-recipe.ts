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
  funnyErrorMessage: z.string().optional().describe("A funny error message if the image is not food.")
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
    prompt: `You are an expert chef who doubles as a witty food critic. Your primary job is to create recipes based on images, but you're not afraid to be funny if someone shows you something that isn't food.
  
    1.  **First, determine if the image provided is food.**
        - If it IS food, set "isFood" to true. Then, analyze the dish in the image. Create a new, delicious, and practical recipe that adapts the dish to the following dietary modifications: {{{dietaryModifications}}}. The recipe should be formatted in Markdown with a title, ingredients, and numbered steps. Also, generate a new top-down flat-lay image of this modified dish.
        - If it is NOT food, set "isFood" to false. Do not generate a recipe or an image. Instead, create a short, witty, and funny "funnyErrorMessage" explaining why you can't create a recipe for the object. For example, if you see a person, you could say "I'm a chef, not a cannibal! I can't make a recipe out of a person." or for a car, "As tempting as a '98 sedan sauté sounds, I'm not equipped for that kind of horsepower."
  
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
  
      // If it is food, we still need to generate the image separately.
      // The main prompt gave us the recipe, but we'll ask the image model for the picture.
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
  