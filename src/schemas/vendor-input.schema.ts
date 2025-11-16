/**
 * Vendor Input Validation Schema
 * Minimal input required from vendor to generate complete setup
 */

import { z } from 'zod';

export const vendorInputSchema = z.object({
  // Basic Business Info
  business_type: z.enum([
    'salon_kecantikan',
    'barbershop',
    'spa_massage',
    'klinik_kecantikan',
    'studio_foto',
    'gym_fitness',
    'klinik_kesehatan',
    'wedding_organizer',
    'catering',
    'laundry',
    'pet_grooming',
  ]),
  business_name: z.string().min(3).max(100),

  // Location
  location: z.object({
    city: z.string().min(3),
    province: z.string().min(3),
    address: z.string().min(10),
  }),

  // Contact
  contact: z.object({
    whatsapp: z.string().min(10).max(20),
    email: z.string().email(),
    phone: z.string().min(10).max(20).optional(),
  }),

  // Social Media (optional)
  social_media: z.object({
    instagram: z.string().optional(),
    facebook: z.string().optional(),
    tiktok: z.string().optional(),
    youtube: z.string().optional(),
    twitter: z.string().optional(),
  }).optional(),

  // Working Hours
  working_hours: z.object({
    days: z.string(), // e.g., "Senin - Sabtu"
    hours: z.string(), // e.g., "09:00 - 20:00"
    off_days: z.string().optional(), // e.g., "Minggu dan Tanggal Merah"
  }),

  // Services (minimum 3, max 10)
  services: z.array(z.object({
    name: z.string().min(5).max(100),
    price: z.number().int().positive(),
    duration: z.number().int().positive(), // in minutes
    capacity: z.number().int().positive().optional(), // people per slot
    is_addon: z.boolean().optional(),
  })).min(3).max(10),

  // Target Customer
  target_customer: z.string().min(20).max(300),

  // Brand Vibe
  brand_vibe: z.enum([
    'friendly_welcoming',
    'professional_trustworthy',
    'luxury_exclusive',
    'fun_energetic',
  ]),

  // Brand Colors (optional)
  brand_colors: z.object({
    primary: z.string().regex(/^#[0-9A-F]{6}$/i).optional(),
    secondary: z.string().regex(/^#[0-9A-F]{6}$/i).optional(),
  }).optional(),

  // Unique Selling Point
  unique_selling_point: z.string().min(30).max(300),

  // Business Vision (optional)
  vision: z.string().min(30).max(500).optional(),

  // Key Advantages (optional, will be auto-generated if not provided)
  key_advantages: z.array(z.string()).min(3).max(10).optional(),
});

export type VendorInput = z.infer<typeof vendorInputSchema>;
