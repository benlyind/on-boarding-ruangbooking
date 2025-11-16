/**
 * Orchestrator Service
 * Coordinates all services to generate complete setup
 */

import { GeminiServiceV2 } from './gemini.service.v2.js';
import { ImagenService } from './imagen.service.js';
import { ImagenProcessorService } from './imagen-processor.service.js';
import { FileExportService } from './file-export.service.js';
import type { VendorInput } from '../schemas/vendor-input.schema.js';
import type { BookingBusiness, UnsplashQueries } from '../schemas/booking-business.schema.js';
import type { ProcessedImages } from './imagen-processor.service.js';
import type { FileExportResult } from './file-export.service.js';

export interface CompleteSetupResult {
  success: boolean;
  data: {
    bookingData: BookingBusiness;
    images: ProcessedImages;
    metadata: {
      generatedAt: string;
      processingTime: number; // seconds
      totalCost: number; // Combined: Gemini + Imagen
      totalTokens: number; // Gemini tokens
      imagenRequestsUsed: number;
      imagenCost: number;
      totalImagesSizeMB: number;
    };
    fileExport?: FileExportResult;
  };
  error?: string;
}

export class OrchestratorService {
  private geminiService: GeminiServiceV2;
  private imagenService: ImagenService;
  private imageProcessorService: ImagenProcessorService;
  private fileExportService: FileExportService;

  constructor() {
    this.geminiService = new GeminiServiceV2();
    this.imagenService = new ImagenService();
    this.imageProcessorService = new ImagenProcessorService();
    this.fileExportService = new FileExportService();

    console.log('[Orchestrator] Service initialized\n');
  }

  /**
   * Generate complete setup from vendor input
   */
  async generateCompleteSetup(vendorInput: VendorInput): Promise<CompleteSetupResult> {
    const overallStart = Date.now();

    try {
      console.log('═'.repeat(80));
      console.log('🚀 STARTING COMPLETE SETUP GENERATION');
      console.log('═'.repeat(80));
      console.log(`Business: ${vendorInput.business_name} (${vendorInput.business_type})`);
      console.log(`Location: ${vendorInput.location.city}, ${vendorInput.location.province}`);
      console.log(`Services: ${vendorInput.services.length} main services`);
      console.log('═'.repeat(80) + '\n');

      // ========================================
      // STEP 1: Generate Booking Data with AI
      // ========================================
      console.log('📝 STEP 1/4: Generating booking data with Gemini AI...\n');
      const aiResult = await this.geminiService.generateComplete(vendorInput);

      const { bookingData, unsplashQueries, totalCost, totalTokens } = aiResult;

      console.log(`✅ Step 1 complete: ${bookingData.services.length} services, ${bookingData.categories.length} categories generated\n`);

      // ========================================
      // STEP 2: Generate Images with Imagen 4.0
      // ========================================
      console.log('🎨 STEP 2/5: Generating images with Imagen 4.0...\n');
      const generatedImages = await this.imagenService.generateAllImages(unsplashQueries);

      const totalImagesGenerated =
        generatedImages.services.length +
        generatedImages.categories.length +
        generatedImages.testimonials.length +
        1 + // hero
        (generatedImages.newsletter ? 1 : 0);

      console.log(`✅ Step 2 complete: ${totalImagesGenerated} images generated\n`);

      // ========================================
      // STEP 3: Process and Optimize Images
      // ========================================
      console.log('⚙️  STEP 3/5: Processing and optimizing images to WebP...\n');
      const processedImages = await this.imageProcessorService.processAllImages(generatedImages);

      // Calculate total image size
      const totalImagesSize =
        processedImages.services.reduce((sum, s) => sum + s.image.webp.size, 0) +
        processedImages.categories.reduce((sum, c) => sum + c.image.webp.size, 0) +
        processedImages.testimonials.reduce((sum, t) => sum + t.image.webp.size, 0) +
        processedImages.hero.webp.size +
        (processedImages.newsletter?.webp.size || 0);

      const totalImagesSizeMB = totalImagesSize / (1024 * 1024);

      console.log(`✅ Step 3 complete: All images processed and optimized\n`);

      // ========================================
      // STEP 4: Export Files to Organized Folder
      // ========================================
      console.log('📁 STEP 4/6: Exporting files to organized folder...\n');

      // First create the preliminary result
      const preliminaryResult: CompleteSetupResult = {
        success: true,
        data: {
          bookingData,
          images: processedImages,
          metadata: {
            generatedAt: new Date().toISOString(),
            processingTime: 0, // Will update later
            totalCost,
            totalTokens,
            imagenRequestsUsed: 0, // Will update later
            imagenCost: 0, // Will update later
            totalImagesSizeMB,
          },
        },
      };

      // Ensure outputs directory exists
      await this.fileExportService.ensureOutputsDirectory();

      // Export files
      const fileExportResult = await this.fileExportService.exportCompleteSetup(preliminaryResult);

      console.log(`✅ Step 4 complete: Files exported to ${fileExportResult.outputDir}\n`);

      // ========================================
      // STEP 5: Finalize and Return
      // ========================================
      console.log('🎉 STEP 5/6: Finalizing complete setup...\n');

      const overallEnd = Date.now();
      const processingTime = (overallEnd - overallStart) / 1000; // in seconds

      const imagenRequests = this.imagenService.getRequestCount();
      const imagenCost = this.imagenService.estimateCost(imagenRequests);
      const combinedCost = totalCost + imagenCost;

      const result: CompleteSetupResult = {
        success: true,
        data: {
          bookingData,
          images: processedImages,
          metadata: {
            generatedAt: new Date().toISOString(),
            processingTime,
            totalCost: combinedCost,
            totalTokens,
            imagenRequestsUsed: imagenRequests,
            imagenCost,
            totalImagesSizeMB,
          },
          fileExport: fileExportResult,
        },
      };

      // Print summary
      console.log('═'.repeat(80));
      console.log('✅ COMPLETE SETUP GENERATION FINISHED SUCCESSFULLY');
      console.log('═'.repeat(80));
      console.log(`⏱️  Total Processing Time: ${processingTime.toFixed(2)}s`);
      console.log(`💰 Total Cost: $${combinedCost.toFixed(6)}`);
      console.log(`   • Gemini 2.5 Pro: $${totalCost.toFixed(6)} (${totalTokens.toLocaleString()} tokens)`);
      console.log(`   • Imagen 4.0: $${imagenCost.toFixed(6)} (${imagenRequests} images)`);
      console.log(`🎨 Images Generated: ${totalImagesGenerated} (all from Imagen 4.0)`);
      console.log(`📦 Total Images Size: ${totalImagesSizeMB.toFixed(2)}MB WebP`);
      console.log(`📝 Data Fields: 150+ fields populated`);
      console.log(`📁 Output Directory: ${fileExportResult.outputDir}`);
      console.log('═'.repeat(80) + '\n');

      console.log('📋 SUMMARY:');
      console.log(`   • Business Profile: ✅`);
      console.log(`   • ${bookingData.categories.length} Categories: ✅`);
      console.log(`   • ${bookingData.services.length} Services: ✅`);
      console.log(`   • ${bookingData.faqs.length} FAQs: ✅`);
      console.log(`   • ${bookingData.testimonials.length} Testimonials: ✅`);
      console.log(`   • ${bookingData.why_choose_us.length} Why Choose Us: ✅`);
      console.log(`   • ${bookingData.footer_features.length} Footer Features: ✅`);
      console.log(`   • ${bookingData.social_media.length} Social Media Links: ✅`);
      console.log(`   • SEO Metadata: ✅`);
      console.log(`   • ${processedImages.services.length} Service Images: ✅`);
      console.log(`   • ${processedImages.categories.length} Category Images: ✅`);
      console.log(`   • ${processedImages.testimonials.length} Testimonial Avatars: ✅`);
      console.log(`   • Hero Banner: ✅`);
      console.log('\n📂 FILES EXPORTED:');
      console.log(`   • data.json: ✅`);
      console.log(`   • summary.txt: ✅`);
      console.log(`   • ${fileExportResult.imagesExported.categories} category images: ✅`);
      console.log(`   • ${fileExportResult.imagesExported.services} service images: ✅`);
      console.log(`   • ${fileExportResult.imagesExported.testimonials} testimonial avatars: ✅`);
      console.log(`   • ${fileExportResult.imagesExported.other} other images: ✅`);
      console.log('═'.repeat(80) + '\n');

      return result;
    } catch (error) {
      const overallEnd = Date.now();
      const processingTime = (overallEnd - overallStart) / 1000;

      console.error('\n' + '═'.repeat(80));
      console.error('❌ SETUP GENERATION FAILED');
      console.error('═'.repeat(80));
      console.error(`⏱️  Time elapsed: ${processingTime.toFixed(2)}s`);
      console.error(`❌ Error:`, error);
      console.error('═'.repeat(80) + '\n');

      return {
        success: false,
        data: null as any,
        error: error instanceof Error ? error.message : 'Unknown error occurred',
      };
    }
  }

  /**
   * Validate vendor input before processing
   */
  validateVendorInput(input: VendorInput): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    // Business name
    if (!input.business_name || input.business_name.length < 3) {
      errors.push('Business name must be at least 3 characters');
    }

    // Services
    if (!input.services || input.services.length < 3) {
      errors.push('At least 3 services are required');
    }

    // Contact
    if (!input.contact.email || !input.contact.whatsapp) {
      errors.push('Email and WhatsApp are required');
    }

    // Location
    if (!input.location.city || !input.location.province) {
      errors.push('City and province are required');
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }
}
