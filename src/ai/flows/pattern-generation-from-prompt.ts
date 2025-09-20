'use server';

/**
 * @fileOverview A pattern generation AI agent.
 *
 * - generatePattern - A function that generates a pattern based on a text prompt.
 * - GeneratePatternInput - The input type for the generatePattern function.
 * - GeneratePatternOutput - The return type for the generatePattern function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePatternInputSchema = z.object({
  prompt: z
    .string()
    .describe('A text prompt describing the pattern to generate.'),
});
export type GeneratePatternInput = z.infer<typeof GeneratePatternInputSchema>;

const GeneratePatternOutputSchema = z.object({
  imageUrl: z.string().describe('The URL of the generated pattern image.'),
});
export type GeneratePatternOutput = z.infer<typeof GeneratePatternOutputSchema>;

export async function generatePattern(input: GeneratePatternInput): Promise<GeneratePatternOutput> {
  return generatePatternFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePatternPrompt',
  input: {schema: GeneratePatternInputSchema},
  output: {schema: GeneratePatternOutputSchema},
  prompt: `Generate an image of a pattern based on the following description: {{{prompt}}}`,
});

const generatePatternFlow = ai.defineFlow(
  {
    name: 'generatePatternFlow',
    inputSchema: GeneratePatternInputSchema,
    outputSchema: GeneratePatternOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      prompt: input.prompt,
      model: 'googleai/imagen-4.0-fast-generate-001',
    });
    return {imageUrl: media.url!};
  }
);
