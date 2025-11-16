/**
 * Unsplash Service
 * Fetch images from Unsplash API using AI-generated queries
 */

import { createApi } from 'unsplash-js';
import type { UnsplashQueries } from '../schemas/booking-business.schema.js';

export interface FetchedImage {
  url: string;
  downloadUrl: string;
  author: string;
  authorUrl: string;
  description: string | null;
  width: number;
  height: number;
}

export interface FetchedImages {
  services: Array<{ serviceName: string; image: FetchedImage }>;
  categories: Array<{ categoryName: string; image: FetchedImage }>;
  testimonials: Array<{ profile: string; image: FetchedImage }>;
  hero: FetchedImage;
  newsletter: FetchedImage | null;
}

export class UnsplashService {
  private unsplash;
  private requestCount = 0;
  private readonly MAX_REQUESTS_PER_HOUR = 50; // Free tier limit

  constructor() {
    const accessKey = process.env.UNSPLASH_ACCESS_KEY;

    if (!accessKey) {
      throw new Error('UNSPLASH_ACCESS_KEY environment variable is required');
    }

    this.unsplash = createApi({
      accessKey,
    });

    console.log('[Unsplash] Service initialized');
  }

  /**
   * Fetch a single random image by search query
   */
  async fetchImageByQuery(query: string, orientation: 'landscape' | 'portrait' | 'squarish' = 'landscape'): Promise<FetchedImage> {
    try {
      // Check rate limit
      if (this.requestCount >= this.MAX_REQUESTS_PER_HOUR) {
        throw new Error(`Unsplash rate limit reached (${this.MAX_REQUESTS_PER_HOUR} requests/hour)`);
      }

      console.log(`[Unsplash] Fetching image for query: "${query}" (${orientation})`);

      const result = await this.unsplash.photos.getRandom({
        query,
        orientation,
        count: 1,
      });

      this.requestCount++;

      if (result.type === 'error') {
        throw new Error(`Unsplash API error: ${result.errors?.[0] || 'Unknown error'}`);
      }

      const photo = Array.isArray(result.response) ? result.response[0] : result.response;

      if (!photo) {
        throw new Error('No photo returned from Unsplash');
      }

      console.log(`[Unsplash] ✅ Image fetched: ${photo.id} by ${photo.user.name}`);

      return {
        url: photo.urls.regular, // Regular size (good balance)
        downloadUrl: photo.links.download_location, // For attribution tracking
        author: photo.user.name,
        authorUrl: photo.user.links.html,
        description: photo.description || photo.alt_description,
        width: photo.width,
        height: photo.height,
      };
    } catch (error) {
      console.error(`[Unsplash] ❌ Error fetching image for "${query}":`, error);

      if (error instanceof Error) {
        throw new Error(`Failed to fetch image: ${error.message}`);
      }

      throw new Error('Failed to fetch image: Unknown error');
    }
  }

  /**
   * Fetch multiple images in parallel with delay to respect rate limits
   */
  private async fetchMultipleInParallel(
    queries: Array<{ query: string; orientation: 'landscape' | 'portrait' | 'squarish' }>,
    delayMs = 100, // Small delay between requests
  ): Promise<FetchedImage[]> {
    const results: FetchedImage[] = [];

    // Process in batches to avoid overwhelming the API
    const batchSize = 5;
    for (let i = 0; i < queries.length; i += batchSize) {
      const batch = queries.slice(i, i + batchSize);

      const batchResults = await Promise.all(
        batch.map(async ({ query, orientation }, index) => {
          // Add staggered delay
          await new Promise((resolve) => setTimeout(resolve, index * delayMs));
          return this.fetchImageByQuery(query, orientation);
        })
      );

      results.push(...batchResults);
    }

    return results;
  }

  /**
   * Fetch all images based on AI-generated queries
   */
  async fetchAllImages(queries: UnsplashQueries): Promise<FetchedImages> {
    try {
      console.log('\n[Unsplash] 🎬 Starting to fetch all images...');
      console.log(`[Unsplash] Services: ${queries.services.length}, Categories: ${queries.categories.length}, Testimonials: ${queries.testimonials.length}`);

      const startTime = Date.now();

      // Prepare all queries with orientations
      const allQueries = [
        // Services (landscape)
        ...queries.services.map(({ query }) => ({ query, orientation: 'landscape' as const })),
        // Categories (square)
        ...queries.categories.map(({ query }) => ({ query, orientation: 'squarish' as const })),
        // Testimonials (portrait/square)
        ...queries.testimonials.map(({ query }) => ({ query, orientation: 'squarish' as const })),
        // Hero (landscape)
        { query: queries.hero, orientation: 'landscape' as const },
        // Newsletter (optional, landscape)
        ...(queries.newsletter ? [{ query: queries.newsletter, orientation: 'landscape' as const }] : []),
      ];

      console.log(`[Unsplash] Total images to fetch: ${allQueries.length}`);

      // Fetch all in parallel with rate limiting
      const allImages = await this.fetchMultipleInParallel(allQueries);

      // Map back to structured format
      let index = 0;

      const serviceImages = queries.services.map((s) => ({
        serviceName: s.serviceName,
        image: allImages[index++],
      }));

      const categoryImages = queries.categories.map((c) => ({
        categoryName: c.categoryName,
        image: allImages[index++],
      }));

      const testimonialImages = queries.testimonials.map((t) => ({
        profile: t.profile,
        image: allImages[index++],
      }));

      const heroImage = allImages[index++];
      const newsletterImage = queries.newsletter ? allImages[index++] : null;

      const endTime = Date.now();
      const duration = ((endTime - startTime) / 1000).toFixed(2);

      console.log(`\n[Unsplash] ✅ All images fetched successfully in ${duration}s`);
      console.log(`[Unsplash] 📊 Total requests made: ${this.requestCount}/${this.MAX_REQUESTS_PER_HOUR}\n`);

      return {
        services: serviceImages,
        categories: categoryImages,
        testimonials: testimonialImages,
        hero: heroImage,
        newsletter: newsletterImage,
      };
    } catch (error) {
      console.error('[Unsplash] ❌ Error fetching all images:', error);
      throw error;
    }
  }

  /**
   * Get current request count (for monitoring)
   */
  getRequestCount(): number {
    return this.requestCount;
  }

  /**
   * Reset request count (useful for testing or hourly reset)
   */
  resetRequestCount(): void {
    this.requestCount = 0;
    console.log('[Unsplash] Request count reset to 0');
  }
}
