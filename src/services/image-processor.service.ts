/**
 * Image Processor Service
 * Download, resize, optimize, and convert images using Sharp
 */

import sharp from 'sharp';
import type { FetchedImage, FetchedImages } from './unsplash.service.js';

export interface ProcessedImage {
  original: {
    url: string;
    width: number;
    height: number;
  };
  webp: {
    buffer: Buffer;
    base64: string;
    size: number; // in bytes
  };
  metadata: {
    format: string;
    width: number;
    height: number;
    author: string;
    authorUrl: string;
  };
}

export interface ProcessedImages {
  services: Array<{ serviceName: string; image: ProcessedImage }>;
  categories: Array<{ categoryName: string; image: ProcessedImage }>;
  testimonials: Array<{ profile: string; image: ProcessedImage }>;
  hero: ProcessedImage;
  newsletter: ProcessedImage | null;
}

export class ImageProcessorService {
  private readonly DEFAULT_QUALITY = 85;
  private readonly MAX_DOWNLOAD_SIZE_MB = 10;

  constructor() {
    console.log('[ImageProcessor] Service initialized');
  }

  /**
   * Download image from URL
   */
  private async downloadImage(url: string): Promise<Buffer> {
    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Check content length
      const contentLength = response.headers.get('content-length');
      if (contentLength) {
        const sizeInMB = parseInt(contentLength) / (1024 * 1024);
        if (sizeInMB > this.MAX_DOWNLOAD_SIZE_MB) {
          throw new Error(`Image too large: ${sizeInMB.toFixed(2)}MB (max: ${this.MAX_DOWNLOAD_SIZE_MB}MB)`);
        }
      }

      const arrayBuffer = await response.arrayBuffer();
      return Buffer.from(arrayBuffer);
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to download image: ${error.message}`);
      }
      throw new Error('Failed to download image: Unknown error');
    }
  }

  /**
   * Process a single image: download, resize, convert to WebP
   */
  async processImage(
    fetchedImage: FetchedImage,
    targetWidth: number,
    targetHeight: number,
    quality: number = this.DEFAULT_QUALITY,
  ): Promise<ProcessedImage> {
    try {
      console.log(`[ImageProcessor] Processing ${targetWidth}x${targetHeight} from ${fetchedImage.author}`);

      // Download image
      const imageBuffer = await this.downloadImage(fetchedImage.url);

      // Process with Sharp
      const processed = await sharp(imageBuffer)
        .resize(targetWidth, targetHeight, {
          fit: 'cover', // Crop to exact dimensions
          position: 'center',
        })
        .webp({ quality, effort: 4 }) // effort 4 = good balance of speed/quality
        .toBuffer({ resolveWithObject: true });

      const webpBuffer = processed.data;
      const base64 = webpBuffer.toString('base64');

      console.log(`[ImageProcessor] ✅ Processed to ${processed.info.width}x${processed.info.height} WebP (${(webpBuffer.length / 1024).toFixed(2)}KB)`);

      return {
        original: {
          url: fetchedImage.url,
          width: fetchedImage.width,
          height: fetchedImage.height,
        },
        webp: {
          buffer: webpBuffer,
          base64: `data:image/webp;base64,${base64}`,
          size: webpBuffer.length,
        },
        metadata: {
          format: 'webp',
          width: processed.info.width,
          height: processed.info.height,
          author: fetchedImage.author,
          authorUrl: fetchedImage.authorUrl,
        },
      };
    } catch (error) {
      console.error(`[ImageProcessor] ❌ Error processing image:`, error);

      if (error instanceof Error) {
        throw new Error(`Image processing failed: ${error.message}`);
      }

      throw new Error('Image processing failed: Unknown error');
    }
  }

  /**
   * Process all fetched images with appropriate dimensions
   */
  async processAllImages(fetchedImages: FetchedImages): Promise<ProcessedImages> {
    try {
      console.log('\n[ImageProcessor] 🎬 Starting to process all images...');

      const startTime = Date.now();

      // Process in parallel with batching to avoid memory issues
      const batchSize = 5;
      const results: ProcessedImages = {
        services: [],
        categories: [],
        testimonials: [],
        hero: null as any,
        newsletter: null,
      };

      // Process service images (1080x624)
      console.log(`[ImageProcessor] Processing ${fetchedImages.services.length} service images...`);
      for (let i = 0; i < fetchedImages.services.length; i += batchSize) {
        const batch = fetchedImages.services.slice(i, i + batchSize);
        const processed = await Promise.all(
          batch.map(({ serviceName, image }) =>
            this.processImage(image, 1080, 624).then((proc) => ({ serviceName, image: proc }))
          )
        );
        results.services.push(...processed);
      }

      // Process category images (1080x1080)
      console.log(`[ImageProcessor] Processing ${fetchedImages.categories.length} category images...`);
      for (let i = 0; i < fetchedImages.categories.length; i += batchSize) {
        const batch = fetchedImages.categories.slice(i, i + batchSize);
        const processed = await Promise.all(
          batch.map(({ categoryName, image }) =>
            this.processImage(image, 1080, 1080).then((proc) => ({ categoryName, image: proc }))
          )
        );
        results.categories.push(...processed);
      }

      // Process testimonial avatars (512x512)
      console.log(`[ImageProcessor] Processing ${fetchedImages.testimonials.length} testimonial avatars...`);
      for (let i = 0; i < fetchedImages.testimonials.length; i += batchSize) {
        const batch = fetchedImages.testimonials.slice(i, i + batchSize);
        const processed = await Promise.all(
          batch.map(({ profile, image }) =>
            this.processImage(image, 512, 512).then((proc) => ({ profile, image: proc }))
          )
        );
        results.testimonials.push(...processed);
      }

      // Process hero banner (1920x1080)
      console.log(`[ImageProcessor] Processing hero banner...`);
      results.hero = await this.processImage(fetchedImages.hero, 1920, 1080);

      // Process newsletter image if exists (800x600)
      if (fetchedImages.newsletter) {
        console.log(`[ImageProcessor] Processing newsletter image...`);
        results.newsletter = await this.processImage(fetchedImages.newsletter, 800, 600);
      }

      const endTime = Date.now();
      const duration = ((endTime - startTime) / 1000).toFixed(2);

      // Calculate total size
      const totalSize =
        results.services.reduce((sum, s) => sum + s.image.webp.size, 0) +
        results.categories.reduce((sum, c) => sum + c.image.webp.size, 0) +
        results.testimonials.reduce((sum, t) => sum + t.image.webp.size, 0) +
        results.hero.webp.size +
        (results.newsletter?.webp.size || 0);

      const totalSizeMB = (totalSize / (1024 * 1024)).toFixed(2);

      console.log(`\n[ImageProcessor] ✅ All images processed successfully in ${duration}s`);
      console.log(`[ImageProcessor] 📊 Total size: ${totalSizeMB}MB WebP\n`);

      return results;
    } catch (error) {
      console.error('[ImageProcessor] ❌ Error processing all images:', error);
      throw error;
    }
  }

  /**
   * Process a single image and return only base64 (for quick responses)
   */
  async processToBase64(url: string, width: number, height: number): Promise<string> {
    const buffer = await this.downloadImage(url);

    const processed = await sharp(buffer)
      .resize(width, height, {
        fit: 'cover',
        position: 'center',
      })
      .webp({ quality: this.DEFAULT_QUALITY })
      .toBuffer();

    return `data:image/webp;base64,${processed.toString('base64')}`;
  }
}
