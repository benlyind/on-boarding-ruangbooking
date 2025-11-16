/**
 * File Export Service
 * Extracts base64 images to physical files and organizes output
 */

import fs from 'fs/promises';
import path from 'path';
import type { ProcessedImages } from './imagen-processor.service.js';
import type { BookingBusiness } from '../schemas/booking-business.schema.js';
import type { CompleteSetupResult } from './orchestrator.service.js';

export interface FileExportResult {
  outputDir: string;
  dataFile: string;
  summaryFile: string;
  imagesExported: {
    categories: number;
    services: number;
    testimonials: number;
    other: number;
  };
  totalSize: number; // bytes
}

export class FileExportService {
  private readonly OUTPUTS_DIR = 'outputs';

  constructor() {
    console.log('[FileExport] Service initialized');
  }

  /**
   * Generate output folder name based on business name and timestamp
   */
  private generateFolderName(businessName: string): string {
    const sanitized = businessName
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '') // Remove special chars
      .replace(/\s+/g, '-') // Replace spaces with hyphens
      .substring(0, 50); // Max 50 chars

    const date = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
    return `${sanitized}-${date}`;
  }

  /**
   * Create directory structure
   */
  private async createDirectoryStructure(baseDir: string): Promise<void> {
    const dirs = [
      baseDir,
      path.join(baseDir, 'images'),
      path.join(baseDir, 'images', 'categories'),
      path.join(baseDir, 'images', 'services'),
      path.join(baseDir, 'images', 'testimonials'),
      path.join(baseDir, 'images', 'other'),
    ];

    for (const dir of dirs) {
      await fs.mkdir(dir, { recursive: true });
    }

    console.log(`[FileExport] Created directory structure at ${baseDir}`);
  }

  /**
   * Save image buffer to file
   */
  private async saveImage(buffer: Buffer, filePath: string): Promise<void> {
    // Create parent directories if they don't exist
    const dir = path.dirname(filePath);
    await fs.mkdir(dir, { recursive: true });

    await fs.writeFile(filePath, buffer);
  }

  /**
   * Generate sanitized filename from name
   */
  private sanitizeFilename(name: string): string {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '') // Remove special chars
      .replace(/\s+/g, '-') // Replace spaces with hyphens
      .substring(0, 50); // Max 50 chars
  }

  /**
   * Export all images to physical files
   */
  private async exportImages(
    images: ProcessedImages,
    baseDir: string
  ): Promise<{
    categories: number;
    services: number;
    testimonials: number;
    other: number;
  }> {
    console.log('\n[FileExport] 💾 Exporting images to files...');

    let categoriesCount = 0;
    let servicesCount = 0;
    let testimonialsCount = 0;
    let otherCount = 0;

    // Export category images
    for (const { categoryName, image } of images.categories) {
      const filename = `${this.sanitizeFilename(categoryName)}.webp`;
      const filePath = path.join(baseDir, 'images', 'categories', filename);
      await this.saveImage(image.webp.buffer, filePath);
      categoriesCount++;
    }

    // Export service images
    for (const { serviceName, image } of images.services) {
      const filename = `${this.sanitizeFilename(serviceName)}.webp`;
      const filePath = path.join(baseDir, 'images', 'services', filename);
      await this.saveImage(image.webp.buffer, filePath);
      servicesCount++;
    }

    // Export testimonial avatars
    for (const { profile, image } of images.testimonials) {
      const filename = `${this.sanitizeFilename(profile)}.webp`;
      const filePath = path.join(baseDir, 'images', 'testimonials', filename);
      await this.saveImage(image.webp.buffer, filePath);
      testimonialsCount++;
    }

    // Export why choose us illustrations
    for (const { title, image } of images.why_choose_us) {
      const filename = `${this.sanitizeFilename(title)}.webp`;
      const filePath = path.join(baseDir, 'images', 'why-choose-us', filename);
      await this.saveImage(image.webp.buffer, filePath);
      // Add to other count or create new counter
      otherCount++;
    }

    // Export hero banner
    const heroPath = path.join(baseDir, 'images', 'other', 'hero-banner.webp');
    await this.saveImage(images.hero.webp.buffer, heroPath);
    otherCount++;

    // Export newsletter image if exists
    if (images.newsletter) {
      const newsletterPath = path.join(baseDir, 'images', 'other', 'newsletter.webp');
      await this.saveImage(images.newsletter.webp.buffer, newsletterPath);
      otherCount++;
    }

    // Export additional landing page images
    const contactUsPath = path.join(baseDir, 'images', 'other', 'contact-us.webp');
    await this.saveImage(images.contact_us.webp.buffer, contactUsPath);
    otherCount++;

    const bookingSuccessPath = path.join(baseDir, 'images', 'other', 'booking-success.webp');
    await this.saveImage(images.booking_success.webp.buffer, bookingSuccessPath);
    otherCount++;

    const noDataPath = path.join(baseDir, 'images', 'other', 'no-data.webp');
    await this.saveImage(images.no_data.webp.buffer, noDataPath);
    otherCount++;

    const referEarnPath = path.join(baseDir, 'images', 'other', 'refer-earn.webp');
    await this.saveImage(images.refer_earn.webp.buffer, referEarnPath);
    otherCount++;

    const authPagePath = path.join(baseDir, 'images', 'other', 'auth-page.webp');
    await this.saveImage(images.auth_page.webp.buffer, authPagePath);
    otherCount++;

    const appLogoPath = path.join(baseDir, 'images', 'other', 'app-logo.webp');
    await this.saveImage(images.app_logo.webp.buffer, appLogoPath);
    otherCount++;

    const ogImagePath = path.join(baseDir, 'images', 'other', 'og-image.webp');
    await this.saveImage(images.og_image.webp.buffer, ogImagePath);
    otherCount++;

    console.log(`[FileExport] ✅ Exported ${categoriesCount} category images`);
    console.log(`[FileExport] ✅ Exported ${servicesCount} service images`);
    console.log(`[FileExport] ✅ Exported ${testimonialsCount} testimonial avatars`);
    console.log(`[FileExport] ✅ Exported ${otherCount} other images`);

    return {
      categories: categoriesCount,
      services: servicesCount,
      testimonials: testimonialsCount,
      other: otherCount,
    };
  }

  /**
   * Create data.json with image paths instead of base64
   */
  private createDataWithPaths(
    bookingData: BookingBusiness,
    images: ProcessedImages,
    folderName: string
  ): any {
    const data: any = { ...bookingData };

    // Map image paths for categories
    data.categories = bookingData.categories.map((cat, index) => {
      const imageItem = images.categories.find((img) => img.categoryName === cat.name);
      return {
        ...cat,
        image_path: imageItem
          ? `images/categories/${this.sanitizeFilename(cat.name)}.webp`
          : null,
        image_metadata: imageItem
          ? {
              width: imageItem.image.metadata.width,
              height: imageItem.image.metadata.height,
              format: imageItem.image.metadata.format,
              source: imageItem.image.metadata.source,
              prompt: imageItem.image.original.prompt,
            }
          : null,
      };
    });

    // Map image paths for services
    data.services = bookingData.services.map((service) => {
      const imageItem = images.services.find((img) => img.serviceName === service.name);
      return {
        ...service,
        image_path: imageItem
          ? `images/services/${this.sanitizeFilename(service.name)}.webp`
          : null,
        image_metadata: imageItem
          ? {
              width: imageItem.image.metadata.width,
              height: imageItem.image.metadata.height,
              format: imageItem.image.metadata.format,
              source: imageItem.image.metadata.source,
              prompt: imageItem.image.original.prompt,
            }
          : null,
      };
    });

    // Map image paths for testimonials
    data.testimonials = bookingData.testimonials.map((testimonial) => {
      const imageItem = images.testimonials.find((img) => img.profile === testimonial.name);
      return {
        ...testimonial,
        avatar_path: imageItem
          ? `images/testimonials/${this.sanitizeFilename(testimonial.name)}.webp`
          : null,
        avatar_metadata: imageItem
          ? {
              width: imageItem.image.metadata.width,
              height: imageItem.image.metadata.height,
              format: imageItem.image.metadata.format,
              source: imageItem.image.metadata.source,
              prompt: imageItem.image.original.prompt,
            }
          : null,
      };
    });

    // Map why choose us with images
    data.why_choose_us = bookingData.why_choose_us.map((item) => {
      const imageItem = images.why_choose_us.find((img) => img.title === item.title);
      return {
        ...item,
        image_path: imageItem
          ? `images/why-choose-us/${this.sanitizeFilename(item.title)}.webp`
          : null,
        image_metadata: imageItem
          ? {
              width: imageItem.image.metadata.width,
              height: imageItem.image.metadata.height,
              format: imageItem.image.metadata.format,
              source: imageItem.image.metadata.source,
              prompt: imageItem.image.original.prompt,
            }
          : null,
      };
    });

    // Add image paths for other images
    data.hero_image_path = 'images/other/hero-banner.webp';
    data.hero_image_metadata = {
      width: images.hero.metadata.width,
      height: images.hero.metadata.height,
      format: images.hero.metadata.format,
      source: images.hero.metadata.source,
      prompt: images.hero.original.prompt,
    };

    if (images.newsletter) {
      data.newsletter_image_path = 'images/other/newsletter.webp';
      data.newsletter_image_metadata = {
        width: images.newsletter.metadata.width,
        height: images.newsletter.metadata.height,
        format: images.newsletter.metadata.format,
        source: images.newsletter.metadata.source,
        prompt: images.newsletter.original.prompt,
      };
    }

    // Add metadata for additional landing page images
    data.contact_us_image_path = 'images/other/contact-us.webp';
    data.contact_us_image_metadata = {
      width: images.contact_us.metadata.width,
      height: images.contact_us.metadata.height,
      format: images.contact_us.metadata.format,
      source: images.contact_us.metadata.source,
      prompt: images.contact_us.original.prompt,
    };

    data.booking_success_image_path = 'images/other/booking-success.webp';
    data.booking_success_image_metadata = {
      width: images.booking_success.metadata.width,
      height: images.booking_success.metadata.height,
      format: images.booking_success.metadata.format,
      source: images.booking_success.metadata.source,
      prompt: images.booking_success.original.prompt,
    };

    data.no_data_image_path = 'images/other/no-data.webp';
    data.no_data_image_metadata = {
      width: images.no_data.metadata.width,
      height: images.no_data.metadata.height,
      format: images.no_data.metadata.format,
      source: images.no_data.metadata.source,
      prompt: images.no_data.original.prompt,
    };

    data.refer_earn_image_path = 'images/other/refer-earn.webp';
    data.refer_earn_image_metadata = {
      width: images.refer_earn.metadata.width,
      height: images.refer_earn.metadata.height,
      format: images.refer_earn.metadata.format,
      source: images.refer_earn.metadata.source,
      prompt: images.refer_earn.original.prompt,
    };

    data.auth_page_image_path = 'images/other/auth-page.webp';
    data.auth_page_image_metadata = {
      width: images.auth_page.metadata.width,
      height: images.auth_page.metadata.height,
      format: images.auth_page.metadata.format,
      source: images.auth_page.metadata.source,
      prompt: images.auth_page.original.prompt,
    };

    data.app_logo_image_path = 'images/other/app-logo.webp';
    data.app_logo_image_metadata = {
      width: images.app_logo.metadata.width,
      height: images.app_logo.metadata.height,
      format: images.app_logo.metadata.format,
      source: images.app_logo.metadata.source,
      prompt: images.app_logo.original.prompt,
    };

    data.og_image_path = 'images/other/og-image.webp';
    data.og_image_metadata = {
      width: images.og_image.metadata.width,
      height: images.og_image.metadata.height,
      format: images.og_image.metadata.format,
      source: images.og_image.metadata.source,
      prompt: images.og_image.original.prompt,
    };

    return data;
  }

  /**
   * Generate summary.txt file
   */
  private generateSummary(
    result: CompleteSetupResult,
    exportStats: {
      categories: number;
      services: number;
      testimonials: number;
      other: number;
    }
  ): string {
    const { bookingData, metadata } = result.data;

    const summary = `
╔═══════════════════════════════════════════════════════════════════╗
║       RUANGBOOKING AUTO-SETUP - GENERATION SUMMARY               ║
╚═══════════════════════════════════════════════════════════════════╝

BUSINESS INFORMATION
────────────────────────────────────────────────────────────────────
  Business Name         : ${bookingData.business_profile.name}
  Slogan                : ${bookingData.business_profile.slogan}
  Location              : ${bookingData.contact_info.city}, ${bookingData.contact_info.province}
  Generated At          : ${new Date(metadata.generatedAt).toLocaleString('id-ID')}

GENERATION STATISTICS
────────────────────────────────────────────────────────────────────
  Processing Time       : ${metadata.processingTime.toFixed(2)}s
  AI Cost               : $${metadata.totalCost.toFixed(6)}
  Gemini Tokens         : ${metadata.totalTokens.toLocaleString()}
  Imagen Requests       : ${metadata.imagenRequestsUsed}
  Total Images Size     : ${metadata.totalImagesSizeMB.toFixed(2)} MB

DATA GENERATED
────────────────────────────────────────────────────────────────────
  ✓ Categories          : ${bookingData.categories.length}
  ✓ Services            : ${bookingData.services.length}
  ✓ FAQs                : ${bookingData.faqs.length}
  ✓ Testimonials        : ${bookingData.testimonials.length}
  ✓ Why Choose Us       : ${bookingData.why_choose_us.length}
  ✓ Footer Features     : ${bookingData.footer_features.length}
  ✓ Social Media Links  : ${bookingData.social_media.length}

IMAGES EXPORTED
────────────────────────────────────────────────────────────────────
  ✓ Category Images     : ${exportStats.categories} files
  ✓ Service Images      : ${exportStats.services} files
  ✓ Testimonial Avatars : ${exportStats.testimonials} files
  ✓ Other Images        : ${exportStats.other} files (hero, newsletter)

FILE STRUCTURE
────────────────────────────────────────────────────────────────────
  outputs/
    └── ${this.generateFolderName(bookingData.business_profile.name)}/
        ├── data.json              # Complete business data with image paths
        ├── summary.txt            # This file
        └── images/
            ├── categories/        # ${exportStats.categories} category images
            ├── services/          # ${exportStats.services} service images
            ├── testimonials/      # ${exportStats.testimonials} testimonial avatars
            └── other/             # Hero banner, newsletter image

SEO METADATA
────────────────────────────────────────────────────────────────────
  Meta Title            : ${bookingData.seo.meta_title}
  Meta Description      : ${bookingData.seo.meta_description}
  Keywords              : ${bookingData.seo.meta_keywords}

CONTACT INFORMATION
────────────────────────────────────────────────────────────────────
  Email                 : ${bookingData.contact_info.email}
  WhatsApp              : ${bookingData.contact_info.whatsapp}
  Phone                 : ${bookingData.contact_info.phone}
  Address               : ${bookingData.contact_info.address_full}

BUSINESS HOURS
────────────────────────────────────────────────────────────────────
  Weekdays              : ${bookingData.contact_info.working_hours.weekdays}
  Hours                 : ${bookingData.contact_info.working_hours.hours}
  Off Days              : ${bookingData.contact_info.working_hours.off_days}

╔═══════════════════════════════════════════════════════════════════╗
║  Generated by RuangBooking Auto-Setup                             ║
║  Powered by Google Gemini 2.5 Pro + Unsplash API                  ║
╚═══════════════════════════════════════════════════════════════════╝
`.trim();

    return summary;
  }

  /**
   * Export complete setup to organized folder structure
   */
  async exportCompleteSetup(result: CompleteSetupResult): Promise<FileExportResult> {
    try {
      console.log('\n[FileExport] 📂 Starting file export...');

      const { bookingData, images, metadata } = result.data;

      // Generate folder name
      const folderName = this.generateFolderName(bookingData.business_profile.name);
      const outputDir = path.join(this.OUTPUTS_DIR, folderName);

      // Create directory structure
      await this.createDirectoryStructure(outputDir);

      // Export images
      const exportStats = await this.exportImages(images, outputDir);

      // Create data.json with image paths
      const dataWithPaths = this.createDataWithPaths(bookingData, images, folderName);
      const dataFile = path.join(outputDir, 'data.json');
      await fs.writeFile(dataFile, JSON.stringify(dataWithPaths, null, 2), 'utf-8');
      console.log(`[FileExport] ✅ Saved data.json`);

      // Create summary.txt
      const summary = this.generateSummary(result, exportStats);
      const summaryFile = path.join(outputDir, 'summary.txt');
      await fs.writeFile(summaryFile, summary, 'utf-8');
      console.log(`[FileExport] ✅ Saved summary.txt`);

      // Calculate total size
      const stats = await fs.stat(outputDir);
      let totalSize = 0;

      // Recursively calculate folder size
      const calculateSize = async (dir: string): Promise<number> => {
        let size = 0;
        const files = await fs.readdir(dir, { withFileTypes: true });

        for (const file of files) {
          const filePath = path.join(dir, file.name);
          if (file.isDirectory()) {
            size += await calculateSize(filePath);
          } else {
            const stat = await fs.stat(filePath);
            size += stat.size;
          }
        }

        return size;
      };

      totalSize = await calculateSize(outputDir);

      console.log(`\n[FileExport] ✅ Export complete!`);
      console.log(`[FileExport] 📁 Output directory: ${outputDir}`);
      console.log(`[FileExport] 📊 Total size: ${(totalSize / (1024 * 1024)).toFixed(2)} MB\n`);

      return {
        outputDir,
        dataFile,
        summaryFile,
        imagesExported: exportStats,
        totalSize,
      };
    } catch (error) {
      console.error('[FileExport] ❌ Error exporting files:', error);
      throw error;
    }
  }

  /**
   * Check if outputs directory exists, create if not
   */
  async ensureOutputsDirectory(): Promise<void> {
    try {
      await fs.access(this.OUTPUTS_DIR);
    } catch {
      await fs.mkdir(this.OUTPUTS_DIR, { recursive: true });
      console.log(`[FileExport] Created outputs directory: ${this.OUTPUTS_DIR}`);
    }
  }
}
