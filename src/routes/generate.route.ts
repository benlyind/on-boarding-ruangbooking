/**
 * Generate Route
 * API endpoint for auto-setup generation
 */

import { Router, type Request, type Response } from 'express';
import { OrchestratorService } from '../services/orchestrator.service.js';
import { vendorInputSchema } from '../schemas/vendor-input.schema.js';
import { ZodError } from 'zod';

const router = Router();
const orchestrator = new OrchestratorService();

/**
 * POST /api/generate-setup
 * Generate complete booking business setup
 */
router.post('/generate-setup', async (req: Request, res: Response) => {
  try {
    console.log('\n📨 Received generate-setup request');

    // Validate request body
    const validatedInput = vendorInputSchema.parse(req.body);

    // Additional validation
    const validation = orchestrator.validateVendorInput(validatedInput);
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: validation.errors,
      });
    }

    // Generate complete setup
    const result = await orchestrator.generateCompleteSetup(validatedInput);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: result.error || 'Setup generation failed',
      });
    }

    // Return success response
    return res.json({
      success: true,
      data: {
        businessProfile: result.data.bookingData.business_profile,
        contactInfo: result.data.bookingData.contact_info,
        themeSettings: result.data.bookingData.theme_settings,
        seo: result.data.bookingData.seo,
        categories: result.data.bookingData.categories,
        services: result.data.bookingData.services,
        footerFeatures: result.data.bookingData.footer_features,
        socialMedia: result.data.bookingData.social_media,
        whyChooseUs: result.data.bookingData.why_choose_us,
        faqs: result.data.bookingData.faqs,
        testimonials: result.data.bookingData.testimonials,
        websiteCopy: result.data.bookingData.website_copy,
        imageRequirements: result.data.bookingData.image_requirements,
        bookingSettings: result.data.bookingData.booking_settings,
        businessHours: result.data.bookingData.business_hours,
        promoSettings: result.data.bookingData.promo_settings,
        images: {
          services: result.data.images.services.map(s => ({
            serviceName: s.serviceName,
            prompt: s.image.original.prompt,
            base64: s.image.webp.base64,
            source: s.image.metadata.source,
          })),
          categories: result.data.images.categories.map(c => ({
            categoryName: c.categoryName,
            prompt: c.image.original.prompt,
            base64: c.image.webp.base64,
            source: c.image.metadata.source,
          })),
          testimonials: result.data.images.testimonials.map(t => ({
            profile: t.profile,
            prompt: t.image.original.prompt,
            base64: t.image.webp.base64,
            source: t.image.metadata.source,
          })),
          hero: {
            prompt: result.data.images.hero.original.prompt,
            base64: result.data.images.hero.webp.base64,
            source: result.data.images.hero.metadata.source,
          },
          newsletter: result.data.images.newsletter
            ? {
                prompt: result.data.images.newsletter.original.prompt,
                base64: result.data.images.newsletter.webp.base64,
                source: result.data.images.newsletter.metadata.source,
              }
            : null,
        },
        metadata: result.data.metadata,
      },
    });
  } catch (error) {
    console.error('❌ Error in generate-setup:', error);

    if (error instanceof ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Invalid request data',
        details: error.errors.map((e) => ({
          path: e.path.join('.'),
          message: e.message,
        })),
      });
    }

    return res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error',
    });
  }
});

/**
 * GET /api/health
 * Health check endpoint
 */
router.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'ruangbooking-auto-setup',
    version: '1.0.0',
  });
});

/**
 * GET /api/version
 * Version info endpoint
 */
router.get('/version', (req: Request, res: Response) => {
  res.json({
    service: 'ruangbooking-auto-setup',
    version: '1.0.0',
    aiModel: 'gemini-2.0-flash-exp',
    imageSource: 'unsplash',
    description: 'Auto-generate complete booking business setup with AI',
  });
});

export default router;
