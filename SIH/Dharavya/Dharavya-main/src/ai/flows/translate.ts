'use server';

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const TranslateInputSchema = z.object({
  targetLanguage: z.string().describe('Target language name or code, e.g., hi, fr, Japanese'),
  texts: z.array(z.string()).min(1).max(200).describe('Array of user-visible strings to translate'),
});
export type TranslateInput = z.infer<typeof TranslateInputSchema>;

const TranslateOutputSchema = z.object({
  translations: z.array(z.string()).describe('Translated strings in the same order'),
});
export type TranslateOutput = z.infer<typeof TranslateOutputSchema>;

const prompt = ai.definePrompt({
  name: 'pageTranslatePrompt',
  input: { schema: TranslateInputSchema },
  output: { schema: TranslateOutputSchema },
  prompt: `You are a professional translator.
Given a list of UI strings and a target language, translate each string naturally and concisely for a web UI.
- Maintain placeholders and punctuation.
- Do not add numbering or extra commentary.
- Return only the translations array aligned to the inputs.

Target Language: {{{targetLanguage}}}

Strings:
{{#each texts}}
- {{this}}
{{/each}}`,
});

export async function translateTexts(input: TranslateInput): Promise<TranslateOutput> {
  const { output } = await prompt(input);
  return output!;
}


