/**
 * Gemini AI Service V2
 * Using official @google/genai SDK with JSON mode (no strict schema)
 * This approach works better for complex data structures
 */

import { GoogleGenAI } from '@google/genai';
import {
  bookingBusinessSchema,
  unsplashQueriesSchema,
  type BookingBusiness,
  type UnsplashQueries,
} from '../schemas/booking-business.schema.js';
import type { VendorInput } from '../schemas/vendor-input.schema.js';
import { buildDataGenerationPrompt } from '../prompts/data-generation.prompt.js';
import { buildQueryGenerationPrompt } from '../prompts/query-generation.prompt.js';

export class GeminiServiceV2 {
  private ai: GoogleGenAI;
  private modelName = 'gemini-2.5-pro'; // Latest Gemini model for better quality

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is required');
    }

    this.ai = new GoogleGenAI({
      apiKey,
    });

    console.log('[Gemini V2] Service initialized with @google/genai SDK');
    console.log(`[Gemini V2] Using model: ${this.modelName}`);
  }

  /**
   * Generate complete booking business data using JSON mode
   */
  async generateBookingData(vendorInput: VendorInput): Promise<{
    data: BookingBusiness;
    tokensUsed: number;
    cost: number;
  }> {
    const maxRetries = 3;
    let lastError: Error | null = null;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        console.log(`[Gemini V2] Generating complete booking business data... (Attempt ${attempt}/${maxRetries})`);
        console.log(`[Gemini V2] Business: ${vendorInput.business_name} (${vendorInput.business_type})`);

        const prompt = buildDataGenerationPrompt(vendorInput);

        const startTime = Date.now();

        // Use generateContent in text mode (more flexible for large JSON)
        const response = await this.ai.models.generateContent({
          model: this.modelName,
          contents: prompt,
          config: {
            temperature: 0.3, // Lower temperature for consistent output
            maxOutputTokens: 16384, // Higher limit to prevent truncation
          },
        });

        const endTime = Date.now();
        const duration = ((endTime - startTime) / 1000).toFixed(2);

        // Parse JSON response
        let jsonText = response.text;
        if (!jsonText) {
          throw new Error('Empty response from Gemini');
        }

        // Extract JSON from markdown code blocks if present
        const jsonMatch = jsonText.match(/```json\s*([\s\S]*?)\s*```/) || jsonText.match(/```\s*([\s\S]*?)\s*```/);
        if (jsonMatch) {
          jsonText = jsonMatch[1].trim();
        }

        // Try to parse JSON
        let parsedData;
        try {
          parsedData = JSON.parse(jsonText);
        } catch (parseError) {
          console.warn(`[Gemini V2] ⚠️ JSON parse error on attempt ${attempt}: ${parseError}`);
          console.warn(`[Gemini V2] Response length: ${jsonText.length} characters`);
          if (attempt < maxRetries) {
            console.log(`[Gemini V2] Retrying...`);
            lastError = parseError as Error;
            continue; // Retry
          }
          throw parseError; // Last attempt, throw the error
        }

        // Validate with Zod schema
        let validatedData;
        try {
          validatedData = bookingBusinessSchema.parse(parsedData);
        } catch (zodError) {
          console.warn(`[Gemini V2] ⚠️ Schema validation error on attempt ${attempt}:`, zodError);
          if (attempt < maxRetries) {
            console.log(`[Gemini V2] Retrying with modified prompt to fix validation errors...`);
            lastError = zodError as Error;
            continue; // Retry
          }
          throw zodError; // Last attempt, throw the error
        }

        console.log(`[Gemini V2] ✅ Data generated and validated in ${duration}s`);

        // Calculate cost (Gemini 1.5 Pro pricing)
        const inputTokens = response.usageMetadata?.promptTokenCount || 0;
        const outputTokens = response.usageMetadata?.candidatesTokenCount || 0;
        const totalTokens = inputTokens + outputTokens;

        // Gemini 1.5 Pro: $1.25 per 1M input tokens, $5.00 per 1M output tokens
        const inputCost = (inputTokens / 1_000_000) * 1.25;
        const outputCost = (outputTokens / 1_000_000) * 5.00;
        const totalCost = inputCost + outputCost;

        console.log(`[Gemini V2] 📊 Tokens: ${inputTokens} input + ${outputTokens} output = ${totalTokens} total`);
        console.log(`[Gemini V2] 💰 Cost: $${totalCost.toFixed(6)}`);

        return {
          data: validatedData,
          tokensUsed: totalTokens,
          cost: totalCost,
        };
      } catch (error) {
        if (attempt === maxRetries) {
          console.error('[Gemini V2] ❌ Error generating booking data after all retries:', error);

          if (error instanceof Error) {
            throw new Error(`Failed to generate booking data: ${error.message}`);
          }

          throw new Error('Failed to generate booking data: Unknown error');
        }
        // Continue to next iteration
        lastError = error as Error;
      }
    }

    // This should never be reached due to the throw in the last attempt
    throw lastError || new Error('Failed to generate booking data: Unknown error');
  }

  /**
   * Generate Unsplash search queries
   */
  async generateUnsplashQueries(bookingData: BookingBusiness): Promise<{
    queries: UnsplashQueries;
    tokensUsed: number;
    cost: number;
  }> {
    try {
      console.log('[Gemini V2] Generating Unsplash search queries...');

      const prompt = buildQueryGenerationPrompt(bookingData);

      const startTime = Date.now();

      const response = await this.ai.models.generateContent({
        model: this.modelName,
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.7,
        },
      });

      const endTime = Date.now();
      const duration = ((endTime - startTime) / 1000).toFixed(2);

      // Parse and validate
      const jsonText = response.text;
      if (!jsonText) {
        throw new Error('Empty response from Gemini');
      }
      const parsedQueries = JSON.parse(jsonText);
      const validatedQueries = unsplashQueriesSchema.parse(parsedQueries);

      console.log(`[Gemini V2] ✅ Queries generated in ${duration}s`);

      // Calculate cost (Gemini 1.5 Pro pricing)
      const inputTokens = response.usageMetadata?.promptTokenCount || 0;
      const outputTokens = response.usageMetadata?.candidatesTokenCount || 0;
      const totalTokens = inputTokens + outputTokens;

      // Gemini 1.5 Pro: $1.25 per 1M input tokens, $5.00 per 1M output tokens
      const inputCost = (inputTokens / 1_000_000) * 1.25;
      const outputCost = (outputTokens / 1_000_000) * 5.00;
      const totalCost = inputCost + outputCost;

      console.log(`[Gemini V2] 📊 Tokens: ${inputTokens} input + ${outputTokens} output = ${totalTokens} total`);
      console.log(`[Gemini V2] 💰 Cost: $${totalCost.toFixed(6)}`);

      return {
        queries: validatedQueries,
        tokensUsed: totalTokens,
        cost: totalCost,
      };
    } catch (error) {
      console.error('[Gemini V2] ❌ Error generating queries:', error);

      if (error instanceof Error) {
        throw new Error(`Failed to generate Unsplash queries: ${error.message}`);
      }

      throw new Error('Failed to generate Unsplash queries: Unknown error');
    }
  }

  /**
   * Generate both booking data and queries (main entry point)
   */
  async generateComplete(vendorInput: VendorInput): Promise<{
    bookingData: BookingBusiness;
    unsplashQueries: UnsplashQueries;
    totalTokens: number;
    totalCost: number;
    duration: number;
  }> {
    try {
      const overallStart = Date.now();

      // Step 1: Generate booking data
      const dataResult = await this.generateBookingData(vendorInput);

      // Step 2: Generate Unsplash queries
      const queriesResult = await this.generateUnsplashQueries(dataResult.data);

      const overallEnd = Date.now();
      const totalDuration = (overallEnd - overallStart) / 1000;

      const totalTokens = dataResult.tokensUsed + queriesResult.tokensUsed;
      const totalCost = dataResult.cost + queriesResult.cost;

      console.log(`\n[Gemini V2] 🎉 COMPLETE GENERATION FINISHED`);
      console.log(`[Gemini V2] ⏱️  Total Duration: ${totalDuration.toFixed(2)}s`);
      console.log(`[Gemini V2] 📊 Total Tokens: ${totalTokens}`);
      console.log(`[Gemini V2] 💰 Total Cost: $${totalCost.toFixed(6)}\n`);

      return {
        bookingData: dataResult.data,
        unsplashQueries: queriesResult.queries,
        totalTokens,
        totalCost,
        duration: totalDuration,
      };
    } catch (error) {
      console.error('[Gemini V2] ❌ Error in complete generation:', error);
      throw error;
    }
  }
}
