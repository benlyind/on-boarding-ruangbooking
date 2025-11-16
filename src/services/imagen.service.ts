/**
 * Google Imagen 4.0 Image Generation Service
 * Generate photorealistic images using Imagen 4.0 via @google/genai
 */

import { GoogleGenAI } from '@google/genai';
import type { UnsplashQueries } from '../schemas/booking-business.schema.js';

export interface GeneratedImage {
  prompt: string;
  imageBytes: string; // base64 encoded image
  mimeType: string;
  width: number;
  height: number;
}

export interface GeneratedImages {
  services: Array<{ serviceName: string; image: GeneratedImage }>;
  categories: Array<{ categoryName: string; image: GeneratedImage }>;
  testimonials: Array<{ profile: string; image: GeneratedImage }>;
  why_choose_us: Array<{ title: string; image: GeneratedImage }>;
  hero: GeneratedImage;
  newsletter: GeneratedImage | null;

  // Additional landing page images
  contact_us: GeneratedImage;
  booking_success: GeneratedImage;
  no_data: GeneratedImage;
  refer_earn: GeneratedImage;
  auth_page: GeneratedImage;
  app_logo: GeneratedImage;
  og_image: GeneratedImage;
}

export class ImagenService {
  private ai: GoogleGenAI;
  private requestCount = 0;
  private readonly MAX_RETRIES = 3;
  private readonly MODEL_NAME = 'imagen-4.0-generate-001';

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is required');
    }

    this.ai = new GoogleGenAI({
      apiKey,
    });

    console.log('[Imagen] Service initialized');
    console.log(`[Imagen] Using model: ${this.MODEL_NAME}`);
  }

  /**
   * Generate a single image from text prompt
   */
  private async generateImage(
    prompt: string,
    aspectRatio: '1:1' | '3:4' | '4:3' | '9:16' | '16:9' = '16:9',
    numberOfImages: number = 1
  ): Promise<GeneratedImage> {
    // Prompt is already detailed from Gemini AI - no need to enhance
    console.log(`[Imagen] Generating image (${aspectRatio}): "${prompt.substring(0, 100)}..."`);

    for (let attempt = 1; attempt <= this.MAX_RETRIES; attempt++) {
      try {
        const response = await this.ai.models.generateImages({
          model: this.MODEL_NAME,
          prompt: prompt,
          config: {
            numberOfImages,
            aspectRatio,
            // personGeneration: 'allow_adult', // Use default (allow_adult)
          },
        });

        if (!response.generatedImages || response.generatedImages.length === 0) {
          throw new Error('No images generated');
        }

        this.requestCount++;

        const generatedImage = response.generatedImages[0];

        if (!generatedImage.image) {
          throw new Error('No image data in response');
        }

        const imageBytes = generatedImage.image.imageBytes;

        // Get dimensions based on aspect ratio
        const dimensions = this.getDimensionsFromAspectRatio(aspectRatio);

        const result: GeneratedImage = {
          prompt: prompt,
          imageBytes: imageBytes || '',
          mimeType: generatedImage.image.mimeType || 'image/png',
          width: dimensions.width,
          height: dimensions.height,
        };

        console.log(`[Imagen] ✅ Image generated (${dimensions.width}x${dimensions.height})`);
        return result;

      } catch (error: any) {
        console.error(`[Imagen] ❌ Attempt ${attempt} failed:`, error.message || error);

        if (attempt === this.MAX_RETRIES) {
          throw new Error(`Failed to generate image after ${this.MAX_RETRIES} attempts: ${error.message || error}`);
        }

        // Wait before retry (exponential backoff)
        await new Promise(resolve => setTimeout(resolve, 3000 * attempt));
      }
    }

    throw new Error('Failed to generate image');
  }

  /**
   * Get dimensions from aspect ratio
   */
  private getDimensionsFromAspectRatio(aspectRatio: string): { width: number; height: number } {
    const dimensions: Record<string, { width: number; height: number }> = {
      '1:1': { width: 1024, height: 1024 },
      '3:4': { width: 768, height: 1024 },
      '4:3': { width: 1024, height: 768 },
      '9:16': { width: 576, height: 1024 },
      '16:9': { width: 1024, height: 576 },
    };

    return dimensions[aspectRatio] || { width: 1024, height: 576 };
  }

  /**
   * Generate all images based on queries
   */
  async generateAllImages(queries: UnsplashQueries): Promise<GeneratedImages> {
    try {
      console.log('\n[Imagen] 🎨 Starting to generate all images with Imagen 4.0...');
      console.log('[Imagen] ⚠️  This will take several minutes and will incur API costs...\n');

      const startTime = Date.now();

      const results: GeneratedImages = {
        services: [],
        categories: [],
        testimonials: [],
        why_choose_us: [],
        hero: null as any,
        newsletter: null,
        contact_us: null as any,
        booking_success: null as any,
        no_data: null as any,
        refer_earn: null as any,
        auth_page: null as any,
        app_logo: null as any,
        og_image: null as any,
      };

      // Calculate total images
      const totalImages =
        queries.services.length +
        queries.categories.length +
        queries.testimonials.length +
        queries.why_choose_us.length +
        1 + // hero
        (queries.newsletter ? 1 : 0) +
        7; // Additional landing page images (contact, success, nodata, refer, auth, logo, og)

      console.log(`[Imagen] 📊 Total images to generate: ${totalImages}`);
      console.log(`[Imagen] 💰 Estimated cost: ~$${(totalImages * 0.04).toFixed(2)} USD\n`);

      // Process with rate limiting (Imagen has rate limits)
      const delayBetweenRequests = 3000; // 3 seconds between requests

      // Generate service images (16:9 landscape)
      console.log(`[Imagen] Generating ${queries.services.length} service images (16:9)...`);
      for (const { serviceName, query } of queries.services) {
        const image = await this.generateImage(query, '16:9', 1);
        results.services.push({ serviceName, image });
        console.log(`[Imagen] Progress: ${results.services.length}/${queries.services.length} service images ✓`);

        if (results.services.length < queries.services.length) {
          await new Promise(resolve => setTimeout(resolve, delayBetweenRequests));
        }
      }

      // Generate category images (1:1 square)
      console.log(`\n[Imagen] Generating ${queries.categories.length} category images (1:1)...`);
      for (const { categoryName, query } of queries.categories) {
        const image = await this.generateImage(query, '1:1', 1);
        results.categories.push({ categoryName, image });
        console.log(`[Imagen] Progress: ${results.categories.length}/${queries.categories.length} category images ✓`);

        if (results.categories.length < queries.categories.length) {
          await new Promise(resolve => setTimeout(resolve, delayBetweenRequests));
        }
      }

      // Generate testimonial portraits (1:1 square)
      console.log(`\n[Imagen] Generating ${queries.testimonials.length} testimonial portraits (1:1)...`);
      for (const { profile, query } of queries.testimonials) {
        const image = await this.generateImage(query, '1:1', 1);
        results.testimonials.push({ profile, image });
        console.log(`[Imagen] Progress: ${results.testimonials.length}/${queries.testimonials.length} portraits ✓`);

        if (results.testimonials.length < queries.testimonials.length) {
          await new Promise(resolve => setTimeout(resolve, delayBetweenRequests));
        }
      }

      // Generate why choose us illustrations (1:1 square)
      console.log(`\n[Imagen] Generating ${queries.why_choose_us.length} why choose us illustrations (1:1)...`);
      for (const { title, query } of queries.why_choose_us) {
        await new Promise(resolve => setTimeout(resolve, delayBetweenRequests));
        const image = await this.generateImage(query, '1:1', 1);
        results.why_choose_us.push({ title, image });
        console.log(`[Imagen] Progress: ${results.why_choose_us.length}/${queries.why_choose_us.length} illustrations ✓`);
      }

      // Generate hero banner (16:9 landscape)
      console.log(`\n[Imagen] Generating hero banner (16:9)...`);
      results.hero = await this.generateImage(queries.hero, '16:9', 1);
      console.log(`[Imagen] Hero banner ✓`);

      // Generate newsletter image if exists (4:3 landscape)
      if (queries.newsletter) {
        await new Promise(resolve => setTimeout(resolve, delayBetweenRequests));
        console.log(`\n[Imagen] Generating newsletter image (4:3)...`);
        results.newsletter = await this.generateImage(queries.newsletter, '4:3', 1);
        console.log(`[Imagen] Newsletter image ✓`);
      }

      // Generate additional landing page images (1:1 square for consistency)
      console.log(`\n[Imagen] Generating 7 additional landing page images (1:1)...`);

      await new Promise(resolve => setTimeout(resolve, delayBetweenRequests));
      console.log(`[Imagen] Generating contact us illustration...`);
      results.contact_us = await this.generateImage(queries.contact_us, '1:1', 1);
      console.log(`[Imagen] Contact us illustration ✓`);

      await new Promise(resolve => setTimeout(resolve, delayBetweenRequests));
      console.log(`[Imagen] Generating booking success illustration...`);
      results.booking_success = await this.generateImage(queries.booking_success, '1:1', 1);
      console.log(`[Imagen] Booking success illustration ✓`);

      await new Promise(resolve => setTimeout(resolve, delayBetweenRequests));
      console.log(`[Imagen] Generating no data placeholder...`);
      results.no_data = await this.generateImage(queries.no_data, '1:1', 1);
      console.log(`[Imagen] No data placeholder ✓`);

      await new Promise(resolve => setTimeout(resolve, delayBetweenRequests));
      console.log(`[Imagen] Generating refer & earn illustration...`);
      results.refer_earn = await this.generateImage(queries.refer_earn, '1:1', 1);
      console.log(`[Imagen] Refer & earn illustration ✓`);

      await new Promise(resolve => setTimeout(resolve, delayBetweenRequests));
      console.log(`[Imagen] Generating auth page illustration...`);
      results.auth_page = await this.generateImage(queries.auth_page, '1:1', 1);
      console.log(`[Imagen] Auth page illustration ✓`);

      await new Promise(resolve => setTimeout(resolve, delayBetweenRequests));
      console.log(`[Imagen] Generating business logo...`);
      results.app_logo = await this.generateImage(queries.app_logo, '1:1', 1);
      console.log(`[Imagen] Business logo ✓`);

      await new Promise(resolve => setTimeout(resolve, delayBetweenRequests));
      console.log(`[Imagen] Generating OG social media image (16:9)...`);
      results.og_image = await this.generateImage(queries.og_image, '16:9', 1);
      console.log(`[Imagen] OG image ✓`);

      const endTime = Date.now();
      const duration = ((endTime - startTime) / 1000).toFixed(2);

      console.log(`\n[Imagen] ✅ All images generated successfully in ${duration}s`);
      console.log(`[Imagen] 📊 Total images: ${totalImages}`);
      console.log(`[Imagen] 📊 Total API calls: ${this.requestCount}`);
      console.log(`[Imagen] 💰 Actual cost: ~$${(this.requestCount * 0.04).toFixed(2)} USD\n`);

      return results;
    } catch (error) {
      console.error('[Imagen] ❌ Error generating all images:', error);
      throw error;
    }
  }

  /**
   * Get request count
   */
  getRequestCount(): number {
    return this.requestCount;
  }

  /**
   * Estimate cost based on number of images
   * Imagen 4.0: ~$0.04 per image
   */
  estimateCost(imageCount: number): number {
    return imageCount * 0.04;
  }
}
