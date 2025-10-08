'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing product reviews using sentiment analysis.
 *
 * It exports:
 * - `analyzeProductReviews`: A function that takes a product's reviews as input and returns an analysis of their sentiment.
 * - `AnalyzeProductReviewsInput`: The input type for the `analyzeProductReviews` function.
 * - `AnalyzeProductReviewsOutput`: The output type for the `analyzeProductReviews` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeProductReviewsInputSchema = z.object({
  productName: z.string().describe('The name of the product being reviewed.'),
  reviews: z.array(z.string()).describe('An array of customer reviews for the product.'),
});

export type AnalyzeProductReviewsInput = z.infer<typeof AnalyzeProductReviewsInputSchema>;

const AnalyzeProductReviewsOutputSchema = z.object({
  overallSentiment: z
    .string()
    .describe(
      'The overall sentiment of the reviews (e.g., positive, negative, neutral).' + 
      'Provide a summary (one short sentence) of the review sentiments' 
    ),
  detailedAnalysis: z
    .array(z.object({
      review: z.string().describe('The original review text.'),
      sentiment: z.string().describe('The sentiment of the review (positive, negative, or neutral).'),
      reason: z.string().optional().describe('The reason or explanation for the sentiment.'),
    }))
    .describe('A detailed analysis of each review, including its sentiment.'),
});

export type AnalyzeProductReviewsOutput = z.infer<typeof AnalyzeProductReviewsOutputSchema>;

export async function analyzeProductReviews(input: AnalyzeProductReviewsInput): Promise<AnalyzeProductReviewsOutput> {
  return analyzeProductReviewsFlow(input);
}

const analyzeProductReviewsPrompt = ai.definePrompt({
  name: 'analyzeProductReviewsPrompt',
  input: {
    schema: AnalyzeProductReviewsInputSchema,
  },
  output: {
    schema: AnalyzeProductReviewsOutputSchema,
  },
  prompt: `You are an AI expert in sentiment analysis of product reviews.

Analyze the following product reviews for "{{productName}}" and provide an overall sentiment and a detailed analysis of each review.

Reviews:
{{#each reviews}}
- {{{this}}}
{{/each}}

Output should be formatted as a JSON object matching the following schema:
${JSON.stringify(AnalyzeProductReviewsOutputSchema.describe('The schema to output.'))}
`,
});

const analyzeProductReviewsFlow = ai.defineFlow(
  {
    name: 'analyzeProductReviewsFlow',
    inputSchema: AnalyzeProductReviewsInputSchema,
    outputSchema: AnalyzeProductReviewsOutputSchema,
  },
  async input => {
    const {output} = await analyzeProductReviewsPrompt(input);
    return output!;
  }
);
