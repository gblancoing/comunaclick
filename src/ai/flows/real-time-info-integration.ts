'use server';
/**
 * @fileOverview This file defines a Genkit flow for automatically updating store information from public internet sources.
 *
 * - `updateStoreInfo`: A function that triggers the store information update process.
 * - `UpdateStoreInfoInput`: The input type for the `updateStoreInfo` function, specifying the store and information to update.
 * - `UpdateStoreInfoOutput`: The output type for the `updateStoreInfo` function, confirming the update status.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const UpdateStoreInfoInputSchema = z.object({
  storeName: z.string().describe('The name of the store to update.'),
  storeUrl: z.string().url().describe('The public URL of the store.'),
  infoType: z
    .string()
    .describe(
      'The type of information to update (e.g., business hours, special offers, inventory).'    ),
});
export type UpdateStoreInfoInput = z.infer<typeof UpdateStoreInfoInputSchema>;

const UpdateStoreInfoOutputSchema = z.object({
  updateStatus: z
    .string()
    .describe('The status of the information update (e.g., success, failure).'),
});
export type UpdateStoreInfoOutput = z.infer<typeof UpdateStoreInfoOutputSchema>;

export async function updateStoreInfo(input: UpdateStoreInfoInput): Promise<UpdateStoreInfoOutput> {
  return updateStoreInfoFlow(input);
}

const prompt = ai.definePrompt({
  name: 'updateStoreInfoPrompt',
  input: {schema: UpdateStoreInfoInputSchema},
  output: {schema: UpdateStoreInfoOutputSchema},
  prompt: `You are an AI assistant tasked with updating store information from public internet sources.

  You will receive the store name, its public URL, and the type of information to update.
  Your task is to extract the requested information from the URL and provide an update status.

  Store Name: {{{storeName}}}
  Store URL: {{{storeUrl}}}
  Information Type: {{{infoType}}}

  Based on the information extracted, set the updateStatus field to either "success" or "failure".  If you find contradictory information, report failure.
  If you find no new information, also report failure.
  Be brief.
  `,
});

const updateStoreInfoFlow = ai.defineFlow(
  {
    name: 'updateStoreInfoFlow',
    inputSchema: UpdateStoreInfoInputSchema,
    outputSchema: UpdateStoreInfoOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
