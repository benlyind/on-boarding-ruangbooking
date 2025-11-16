/**
 * Gemini AI Service
 * Using Vercel AI SDK + Google Gemini 2.0 Flash for data generation
 */

import { generateObject } from 'ai';
import { google } from '@ai-sdk/google';
import { zodToJsonSchema } from 'zod-to-json-schema';
import {
  bookingBusinessSchema,
  unsplashQueriesSchema,
  type BookingBusiness,
  type UnsplashQueries,
} from '../schemas/booking-business.schema.js';
import type { VendorInput } from '../schemas/vendor-input.schema.js';
import { buildDataGenerationPrompt } from '../prompts/data-generation.prompt.js';
import { buildQueryGenerationPrompt } from '../prompts/query-generation.prompt.js';

export class GeminiService {
  private model;
  private modelName = 'gemini-2.0-flash-exp'; // Free during experimental phase

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is required');
    }

    // Set environment variable for Google AI SDK
    process.env.GOOGLE_GENERATIVE_AI_API_KEY = apiKey;

    this.model = google(this.modelName);
  }

  /**
   * Generate complete booking business data from vendor input
   */
  async generateBookingData(vendorInput: VendorInput): Promise<{
    data: BookingBusiness;
    tokensUsed: number;
    cost: number;
  }> {
    try {
      console.log('[Gemini] Generating complete booking business data...');
      console.log(`[Gemini] Business: ${vendorInput.business_name} (${vendorInput.business_type})`);

      const prompt = buildDataGenerationPrompt(vendorInput);

      const startTime = Date.now();

      // Note: Using text generation with JSON mode instead of strict schema
      // because the schema is too complex for Gemini's constraint system
      const result = await generateObject({
        model: this.model,
        schema: bookingBusinessSchema,
        prompt,
        temperature: 0.8,
        mode: 'json', // Use JSON mode without strict schema validation
      });

      const endTime = Date.now();
      const duration = ((endTime - startTime) / 1000).toFixed(2);

      console.log(`[Gemini] ✅ Data generated successfully in ${duration}s`);

      // Calculate cost (Gemini 2.0 Flash experimental is free, but we calculate for production)
      // Input: $0.10 per 1M tokens, Output: $0.40 per 1M tokens
      const inputTokens = result.usage?.promptTokens || 0;
      const outputTokens = result.usage?.completionTokens || 0;
      const totalTokens = inputTokens + outputTokens;

      const inputCost = (inputTokens / 1_000_000) * 0.10;
      const outputCost = (outputTokens / 1_000_000) * 0.40;
      const totalCost = inputCost + outputCost;

      console.log(`[Gemini] 📊 Tokens: ${inputTokens} input + ${outputTokens} output = ${totalTokens} total`);
      console.log(`[Gemini] 💰 Cost: $${totalCost.toFixed(6)} (Input: $${inputCost.toFixed(6)}, Output: $${outputCost.toFixed(6)})`);

      return {
        data: result.object,
        tokensUsed: totalTokens,
        cost: totalCost,
      };
    } catch (error) {
      console.error('[Gemini] ❌ Error generating booking data:', error);

      if (error instanceof Error) {
        throw new Error(`Failed to generate booking data: ${error.message}`);
      }

      throw new Error('Failed to generate booking data: Unknown error');
    }
  }

  /**
   * Generate Unsplash search queries from booking data
   */
  async generateUnsplashQueries(bookingData: BookingBusiness): Promise<{
    queries: UnsplashQueries;
    tokensUsed: number;
    cost: number;
  }> {
    try {
      console.log('[Gemini] Generating Unsplash search queries...');

      const prompt = buildQueryGenerationPrompt(bookingData);

      const startTime = Date.now();

      const result = await generateObject({
        model: this.model,
        schema: unsplashQueriesSchema,
        prompt,
        temperature: 0.7,
        mode: 'json', // Use JSON mode
      });

      const endTime = Date.now();
      const duration = ((endTime - startTime) / 1000).toFixed(2);

      console.log(`[Gemini] ✅ Queries generated successfully in ${duration}s`);

      // Calculate cost
      const inputTokens = result.usage?.promptTokens || 0;
      const outputTokens = result.usage?.completionTokens || 0;
      const totalTokens = inputTokens + outputTokens;

      const inputCost = (inputTokens / 1_000_000) * 0.10;
      const outputCost = (outputTokens / 1_000_000) * 0.40;
      const totalCost = inputCost + outputCost;

      console.log(`[Gemini] 📊 Tokens: ${inputTokens} input + ${outputTokens} output = ${totalTokens} total`);
      console.log(`[Gemini] 💰 Cost: $${totalCost.toFixed(6)}`);

      return {
        queries: result.object,
        tokensUsed: totalTokens,
        cost: totalCost,
      };
    } catch (error) {
      console.error('[Gemini] ❌ Error generating Unsplash queries:', error);

      if (error instanceof Error) {
        throw new Error(`Failed to generate Unsplash queries: ${error.message}`);
      }

      throw new Error('Failed to generate Unsplash queries: Unknown error');
    }
  }

  /**
   * Generate both booking data and Unsplash queries in one call
   * More efficient than calling separately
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

      // Step 2: Generate Unsplash queries from booking data
      const queriesResult = await this.generateUnsplashQueries(dataResult.data);

      const overallEnd = Date.now();
      const totalDuration = (overallEnd - overallStart) / 1000; // in seconds

      const totalTokens = dataResult.tokensUsed + queriesResult.tokensUsed;
      const totalCost = dataResult.cost + queriesResult.cost;

      console.log(`\n[Gemini] 🎉 COMPLETE GENERATION FINISHED`);
      console.log(`[Gemini] ⏱️  Total Duration: ${totalDuration.toFixed(2)}s`);
      console.log(`[Gemini] 📊 Total Tokens: ${totalTokens}`);
      console.log(`[Gemini] 💰 Total Cost: $${totalCost.toFixed(6)}\n`);

      return {
        bookingData: dataResult.data,
        unsplashQueries: queriesResult.queries,
        totalTokens,
        totalCost,
        duration: totalDuration,
      };
    } catch (error) {
      console.error('[Gemini] ❌ Error in complete generation:', error);
      throw error;
    }
  }
}
