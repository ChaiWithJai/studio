'use server';
/**
 * @fileOverview A data de-identification AI agent.
 *
 * - deidentifyDataExports - A function that handles the data de-identification process.
 * - DeidentifyDataExportsInput - The input type for the deidentifyDataExports function.
 * - DeidentifyDataExportsOutput - The return type for the deidentifyDataExports function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DeidentifyDataExportsInputSchema = z.object({
  text: z
    .string()
    .describe('The text to de-identify, potentially containing PHI.'),
});
export type DeidentifyDataExportsInput = z.infer<
  typeof DeidentifyDataExportsInputSchema
>;

const DeidentifyDataExportsOutputSchema = z.object({
  deidentifiedText: z
    .string()
    .describe('The de-identified text, with PHI replaced or removed.'),
  riskAssessment: z
    .string()
    .describe(
      'An assessment of the risk that the de-identification process failed to remove all PHI.'
    ),
});
export type DeidentifyDataExportsOutput = z.infer<
  typeof DeidentifyDataExportsOutputSchema
>;

export async function deidentifyDataExports(
  input: DeidentifyDataExportsInput
): Promise<DeidentifyDataExportsOutput> {
  return deidentifyDataExportsFlow(input);
}

const deidentifyDataExportsPrompt = ai.definePrompt({
  name: 'deidentifyDataExportsPrompt',
  input: {schema: DeidentifyDataExportsInputSchema},
  output: {schema: DeidentifyDataExportsOutputSchema},
  prompt: `You are a data de-identification expert. Your task is to analyze the given text and remove or replace any Personally Identifiable Information (PII) or Protected Health Information (PHI).  After de-identification, you must assess the risk that the process failed to remove all PHI, and include this in the riskAssessment output field.

Text to de-identify: {{{text}}}`,
});

const deidentifyDataExportsFlow = ai.defineFlow(
  {
    name: 'deidentifyDataExportsFlow',
    inputSchema: DeidentifyDataExportsInputSchema,
    outputSchema: DeidentifyDataExportsOutputSchema,
  },
  async input => {
    const {output} = await deidentifyDataExportsPrompt(input);
    return output!;
  }
);
