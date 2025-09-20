'use server';

import {
  generateDesignSuggestions,
  type GenerateDesignSuggestionsOutput,
} from '@/ai/flows/generative-design-suggestions';
import {
  generatePattern,
  type GeneratePatternOutput,
} from '@/ai/flows/pattern-generation-from-prompt';

export async function getDesignSuggestions(
  initialDesign: string
): Promise<GenerateDesignSuggestionsOutput | { error: string }> {
  try {
    const suggestions = await generateDesignSuggestions({ initialDesign });
    return suggestions;
  } catch (e) {
    console.error(e);
    return { error: 'Failed to generate suggestions.' };
  }
}

export async function getGeneratedPattern(
  prompt: string
): Promise<GeneratePatternOutput | { error: string }> {
  try {
    const result = await generatePattern({ prompt });
    return result;
  } catch (e) {
    console.error(e);
    return { error: 'Failed to generate pattern.' };
  }
}
