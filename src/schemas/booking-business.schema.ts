/**
 * Complete Zod Schema for RuangBooking Auto-Generated Data
 * Based on E:\Projects\RUANGBOOKING\setup-promopt\promopt.txt
 */

import { z } from 'zod';

// Business Profile Schema
export const businessProfileSchema = z.object({
  name: z.string().min(3).max(100),
  slogan: z.string().min(10).max(200),
  description_short: z.string().min(50).max(300),
  description_long: z.string().min(150).max(1000),
  established_year: z.string().regex(/^\d{4}$/),
  total_customers: z.string(), // e.g., "5000+"
  total_services: z.string(),
  customer_satisfaction: z.string(), // e.g., "98%"
});

// Contact Info Schema
export const contactInfoSchema = z.object({
  email: z.string().email(),
  phone: z.string().min(10).max(20),
  whatsapp: z.string().min(10).max(20),
  address_full: z.string().min(20),
  city: z.string().min(3),
  province: z.string().min(3),
  postal_code: z.string().optional(),
  maps_url: z.string().url().optional(),
  working_hours: z.object({
    weekdays: z.string(),
    hours: z.string(),
    off_days: z.string(),
  }),
});

// Theme Settings Schema
export const themeSettingsSchema = z.object({
  hero_title: z.string().min(20).max(150),
  hero_subtitle: z.string().min(50).max(300),
  primary_color: z.string().regex(/^#[0-9A-F]{6}$/i),
  secondary_color: z.string().regex(/^#[0-9A-F]{6}$/i),
  copyright_text: z.string(),
});

// SEO Schema
export const seoSchema = z.object({
  meta_title: z.string().min(30).max(70), // Relaxed to 70
  meta_description: z.preprocess(
    (val) => (typeof val === 'string' && val.length > 160 ? val.substring(0, 160) : val),
    z.string().min(120).max(160)
  ),
  meta_keywords: z.string(),
  og_title: z.preprocess(
    (val) => (typeof val === 'string' && val.length > 60 ? val.substring(0, 60) : val),
    z.string().min(30).max(60)
  ),
  og_description: z.string().min(80).max(200),
  og_image_description: z.string().min(50),
});

// Category Schema
export const categorySchema = z.object({
  name: z.string(),
  description: z.string().min(50),
  order: z.number().int().positive(),
  image_description: z.string().min(30),
  // No icon field - categories use images from Unsplash
});

// Service Schema
export const serviceSchema = z.object({
  category: z.string(),
  name: z.string().min(5).max(100),
  price: z.number().int().positive(),
  original_price: z.number().int().positive().nullable(),
  duration_minutes: z.preprocess(
    (val) => (typeof val === 'number' && val <= 0 ? 15 : val), // Auto-fix invalid duration to 15 minutes
    z.number().int().positive()
  ),
  slot_capacity: z.number().int().positive(),
  is_addon: z.boolean(),
  video_url: z.preprocess(
    (val) => (val === '' || val === null ? undefined : val),
    z.string().url().optional()
  ),
  description_html: z.string().min(200), // Rich HTML description
  image_description: z.string().min(50),
  popular_tag: z.boolean(),
  discount_percentage: z.preprocess(
    (val) => (typeof val === 'number' ? Math.round(val) : val),
    z.number().int().min(0).max(100)
  ),
});

// Footer Feature Schema
export const footerFeatureSchema = z.object({
  icon: z.string().min(10), // Full className like "fa-duotone fa-solid fa-calendar-check"
  title: z.string().min(10).max(100),
  description: z.string().min(20).max(200),
  order: z.number().int().positive(),
});

// Social Media Schema
export const socialMediaSchema = z.object({
  platform: z.string(),
  icon: z.string().min(10), // Full className like "fa-brands fa-instagram" or "fa-duotone fa-brands fa-tiktok"
  url: z.string().url(),
  username: z.string(),
  display_name: z.string(),
  color: z.string().regex(/^#[0-9A-F]{6}$/i),
  order: z.number().int().positive(),
  primary: z.boolean(),
});

// Why Choose Us Schema
export const whyChooseUsSchema = z.object({
  icon: z.string().min(10), // Full className like "fa-solid fa-award" or "fa-duotone fa-solid fa-shield"
  title: z.string().min(10).max(100),
  description: z.string().min(100).max(500),
  order: z.number().int().positive(),
  highlight: z.boolean(),
  image_description: z.string().min(30).max(300), // Detailed English description for AI image generation
});

// FAQ Schema
export const faqSchema = z.object({
  question: z.string().min(20).max(300),
  answer: z.string().min(100).max(1000),
  category: z.string(),
  order: z.number().int().positive(),
});

// Testimonial Schema
export const testimonialSchema = z.object({
  name: z.string().min(3).max(100), // Relaxed to 3
  position: z.string().min(2).max(100), // Relaxed to 2 (e.g., "Ibu")
  rating: z.number().int().min(1).max(5),
  avatar_description: z.string().min(30), // Relaxed to 30
  text: z.string().min(50).max(500), // Relaxed to 50
  service_taken: z.string(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  verified: z.boolean(),
  order: z.number().int().positive(),
});

// Website Copy Schema
export const websiteCopySchema = z.object({
  homepage: z.object({
    hero_title: z.string(),
    hero_subtitle: z.string(),
    hero_cta_primary: z.string(),
    hero_cta_secondary: z.string(),
    trust_badge_1: z.string(),
    trust_badge_2: z.string(),
    trust_badge_3: z.string(),
  }),
  newsletter: z.object({
    title: z.string(),
    subtitle: z.string(),
    placeholder: z.string(),
    button_text: z.string(),
    privacy_note: z.string(),
  }),
  footer: z.object({
    description: z.string().min(100),
    quick_links_title: z.string(),
    services_title: z.string(),
    contact_title: z.string(),
    follow_us_title: z.string(),
  }),
});

// Image Requirements Schema
export const imageRequirementsSchema = z.object({
  logo: z.object({
    description: z.string(),
    dimensions: z.string(),
    format: z.string(),
  }),
  favicon: z.object({
    description: z.string(),
    dimensions: z.string(),
    format: z.string(),
  }),
  hero_banner: z.object({
    description: z.string(),
    dimensions: z.string(),
    format: z.string(),
  }),
  og_image: z.object({
    description: z.string(),
    dimensions: z.string(),
    format: z.string(),
  }),
  newsletter_image: z.object({
    description: z.string(),
    dimensions: z.string(),
    format: z.string(),
  }),
});

// Booking Settings Schema
export const bookingSettingsSchema = z.object({
  slot_interval: z.number().int().positive(),
  advance_booking_days: z.number().int().positive(),
  min_booking_notice_hours: z.number().int().positive(),
  cancellation_policy_hours: z.number().int().positive(),
  cancellation_fee_percentage: z.number().int().min(0).max(100),
  auto_confirm_booking: z.boolean(),
  require_payment_upfront: z.boolean(),
  payment_options: z.array(z.string()),
  payment_gateways: z.array(z.string()),
  reminder_notification: z.object({
    whatsapp: z.boolean(),
    email: z.boolean(),
    sms: z.boolean(),
    reminder_hours_before: z.array(z.number()),
  }),
});

// Business Hours Schema
export const businessHoursSchema = z.object({
  monday: z.object({ open: z.string(), close: z.string(), is_open: z.boolean() }),
  tuesday: z.object({ open: z.string(), close: z.string(), is_open: z.boolean() }),
  wednesday: z.object({ open: z.string(), close: z.string(), is_open: z.boolean() }),
  thursday: z.object({ open: z.string(), close: z.string(), is_open: z.boolean() }),
  friday: z.object({ open: z.string(), close: z.string(), is_open: z.boolean() }),
  saturday: z.object({ open: z.string(), close: z.string(), is_open: z.boolean() }),
  sunday: z.object({ open: z.string(), close: z.string(), is_open: z.boolean() }),
});

// Promo Settings Schema
export const promoSettingsSchema = z.object({
  current_promo: z.object({
    title: z.string(),
    description: z.string(),
    start_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    end_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    discount_services: z.array(z.string()),
    terms: z.string(),
  }),
});

// Main Complete Booking Business Schema
export const bookingBusinessSchema = z.object({
  business_profile: businessProfileSchema,
  contact_info: contactInfoSchema,
  theme_settings: themeSettingsSchema,
  seo: seoSchema,
  categories: z.array(categorySchema).min(3).max(10),
  services: z.array(serviceSchema).min(5).max(20),
  footer_features: z.array(footerFeatureSchema).min(4).max(8),
  social_media: z.array(socialMediaSchema).min(3).max(10),
  why_choose_us: z.array(whyChooseUsSchema).min(6).max(10),
  faqs: z.array(faqSchema).min(10).max(20),
  testimonials: z.array(testimonialSchema).min(6).max(12),
  website_copy: websiteCopySchema,
  image_requirements: imageRequirementsSchema,
  booking_settings: bookingSettingsSchema,
  business_hours: businessHoursSchema,
  promo_settings: promoSettingsSchema,
});

// Imagen Prompt Generation Schema (for AI to generate detailed text-to-image prompts)
// Imagen 4.0 supports up to 480 tokens (approximately 2000-3000 characters)
export const unsplashQueriesSchema = z.object({
  services: z.array(z.object({
    serviceName: z.string(),
    query: z.string().min(30).max(2000), // Detailed Imagen prompts (30-2000 chars)
  })),
  categories: z.array(z.object({
    categoryName: z.string(),
    query: z.string().min(30).max(2000), // Detailed Imagen prompts
  })),
  testimonials: z.array(z.object({
    profile: z.string(),
    query: z.string().min(30).max(2000), // Detailed portrait prompts
  })),
  why_choose_us: z.array(z.object({
    title: z.string(),
    query: z.string().min(30).max(2000), // Detailed illustration/icon prompts
  })),
  hero: z.string().min(30).max(2000), // Detailed hero image prompt
  newsletter: z.string().min(30).max(2000).optional(), // Detailed newsletter image prompt

  // Additional landing page images
  contact_us: z.string().min(30).max(2000), // Contact page illustration
  booking_success: z.string().min(30).max(2000), // Success state illustration
  no_data: z.string().min(30).max(2000), // Empty state placeholder
  refer_earn: z.string().min(30).max(2000), // Referral program illustration
  auth_page: z.string().min(30).max(2000), // Login/register page illustration
  app_logo: z.string().min(30).max(2000), // Business logo
  og_image: z.string().min(30).max(2000), // Open Graph social media image
});

// TypeScript Types
export type BusinessProfile = z.infer<typeof businessProfileSchema>;
export type ContactInfo = z.infer<typeof contactInfoSchema>;
export type ThemeSettings = z.infer<typeof themeSettingsSchema>;
export type SEO = z.infer<typeof seoSchema>;
export type Category = z.infer<typeof categorySchema>;
export type Service = z.infer<typeof serviceSchema>;
export type FooterFeature = z.infer<typeof footerFeatureSchema>;
export type SocialMedia = z.infer<typeof socialMediaSchema>;
export type WhyChooseUs = z.infer<typeof whyChooseUsSchema>;
export type FAQ = z.infer<typeof faqSchema>;
export type Testimonial = z.infer<typeof testimonialSchema>;
export type WebsiteCopy = z.infer<typeof websiteCopySchema>;
export type ImageRequirements = z.infer<typeof imageRequirementsSchema>;
export type BookingSettings = z.infer<typeof bookingSettingsSchema>;
export type BusinessHours = z.infer<typeof businessHoursSchema>;
export type PromoSettings = z.infer<typeof promoSettingsSchema>;
export type BookingBusiness = z.infer<typeof bookingBusinessSchema>;
export type UnsplashQueries = z.infer<typeof unsplashQueriesSchema>;
