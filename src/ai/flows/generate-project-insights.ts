'use server';

/**
 * @fileOverview A Genkit flow to generate project insights for mobile app development portfolios.
 *
 * - generateProjectInsights - An async function that takes a project description and returns suggested enhancements.
 * - ProjectInsightsInput - The input type for the generateProjectInsights function.
 * - ProjectInsightsOutput - The return type for the generateProjectInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const ProjectInsightsInputSchema = z.object({
  projectDescription: z
    .string()
    .describe('A high-level description of the mobile app project.'),
});

export type ProjectInsightsInput = z.infer<typeof ProjectInsightsInputSchema>;

const ProjectInsightsOutputSchema = z.object({
  suggestedEnhancements: z
    .string()
    .describe(
      'A list of suggested features or capabilities to enhance the mobile app project.'
    ),
});

export type ProjectInsightsOutput = z.infer<typeof ProjectInsightsOutputSchema>;

export async function generateProjectInsights(
  input: ProjectInsightsInput
): Promise<ProjectInsightsOutput> {
  return generateProjectInsightsFlow(input);
}

const projectInsightsPrompt = ai.definePrompt({
  name: 'projectInsightsPrompt',
  input: {schema: ProjectInsightsInputSchema},
  output: {schema: ProjectInsightsOutputSchema},
  prompt: `You are an AI assistant designed to provide valuable insights for mobile app developers.

  Given a project description, suggest potential features, capabilities, or improvements that would enhance the app and impress potential clients or employers.
  Focus on innovative ideas and real-world scalability.
  Project Description: {{{projectDescription}}}
  `,
});

const generateProjectInsightsFlow = ai.defineFlow(
  {
    name: 'generateProjectInsightsFlow',
    inputSchema: ProjectInsightsInputSchema,
    outputSchema: ProjectInsightsOutputSchema,
  },
  async input => {
    const {output} = await projectInsightsPrompt(input);
    return output!;
  }
);
