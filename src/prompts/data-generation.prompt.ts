/**
 * Dynamic Prompt Builder for Gemini AI Data Generation
 * Based on E:\Projects\RUANGBOOKING\setup-promopt\promopt.txt
 */

import type { VendorInput } from '../schemas/vendor-input.schema.js';

export function buildDataGenerationPrompt(input: VendorInput): string {
  const {
    business_type,
    business_name,
    location,
    contact,
    social_media,
    working_hours,
    services,
    target_customer,
    brand_vibe,
    brand_colors,
    unique_selling_point,
    vision,
    key_advantages,
  } = input;

  // Map business type to Indonesian
  const businessTypeMap: Record<string, string> = {
    salon_kecantikan: 'Salon Kecantikan',
    barbershop: 'Barbershop',
    spa_massage: 'Spa & Massage',
    klinik_kecantikan: 'Klinik Kecantikan',
    studio_foto: 'Studio Foto',
    gym_fitness: 'Gym & Fitness',
    klinik_kesehatan: 'Klinik Kesehatan',
    wedding_organizer: 'Wedding Organizer',
    catering: 'Catering',
    laundry: 'Laundry',
    pet_grooming: 'Pet Grooming',
  };

  const vibeMap: Record<string, string> = {
    friendly_welcoming: 'Ramah & Menyambut (Friendly & Welcoming)',
    professional_trustworthy: 'Profesional & Terpercaya (Professional & Trustworthy)',
    luxury_exclusive: 'Mewah & Eksklusif (Luxury & Exclusive)',
    fun_energetic: 'Menyenangkan & Energik (Fun & Energetic)',
  };

  return `# RUANGBOOKING.COM - COMPLETE INSTANT SETUP GENERATOR

Anda adalah AI assistant ahli dalam membuat konten bisnis booking online untuk pasar Indonesia.

Tugas Anda adalah generate SEMUA data yang dibutuhkan untuk setup lengkap sistem booking online **${business_name}**, termasuk:

- Semua konten website (hero, meta, footer) dalam Bahasa Indonesia natural
- Kategori layanan (minimal 4) dengan deskripsi lengkap
- Layanan detail (minimal 10 termasuk add-ons) dengan HTML descriptions
- FAQ minimal 12 items dengan pertanyaan natural seperti dari customer asli
- Testimoni minimal 8 items dengan variasi profesi dan demografi
- Why Choose Us minimal 8 items dengan icon FontAwesome
- Footer Features minimal 6 items dengan icon FontAwesome
- Social Media Links lengkap dengan icon FontAwesome
- SEO optimization (meta tags, keywords, OG tags)
- Image descriptions untuk setiap gambar (untuk Unsplash API)

---

## INFORMASI BISNIS

**Jenis Bisnis**: ${businessTypeMap[business_type]}

**Nama Bisnis**: ${business_name}

**Lokasi**:
- Kota: ${location.city}
- Provinsi: ${location.province}
- Alamat Lengkap: ${location.address}

**Kontak**:
- WhatsApp: ${contact.whatsapp}
- Email: ${contact.email}
${contact.phone ? `- Telepon: ${contact.phone}` : ''}

**Social Media**:
${social_media?.instagram ? `- Instagram: ${social_media.instagram}` : ''}
${social_media?.facebook ? `- Facebook: ${social_media.facebook}` : ''}
${social_media?.tiktok ? `- TikTok: ${social_media.tiktok}` : ''}
${social_media?.youtube ? `- YouTube: ${social_media.youtube}` : ''}
${social_media?.twitter ? `- Twitter/X: ${social_media.twitter}` : ''}

**Jam Operasional**:
- Hari: ${working_hours.days}
- Jam: ${working_hours.hours}
${working_hours.off_days ? `- Hari Libur: ${working_hours.off_days}` : ''}

**Layanan Utama**:
${services.map((s, i) => `${i + 1}. ${s.name} - Rp ${s.price.toLocaleString('id-ID')} - ${s.duration} menit${s.capacity ? ` - Kapasitas ${s.capacity} orang/slot` : ''}${s.is_addon ? ' (Add-on)' : ''}`).join('\n')}

**Target Customer**: ${target_customer}

**Tone/Gaya Komunikasi**: ${vibeMap[brand_vibe]}

${brand_colors?.primary ? `**Warna Brand**:
- Warna Utama: ${brand_colors.primary}
- Warna Sekunder: ${brand_colors.secondary || brand_colors.primary}` : ''}

**Unique Selling Proposition (USP)**: ${unique_selling_point}

${vision ? `**Visi Bisnis**: ${vision}` : ''}

${key_advantages ? `**Keunggulan Utama**:
${key_advantages.map(a => `- ${a}`).join('\n')}` : ''}

---

## INSTRUKSI PENTING

1. **Bahasa**: Gunakan Bahasa Indonesia yang natural, friendly, dan sesuai dengan tone bisnis
2. **Konten**: Buat konten yang realistis, detail, dan siap pakai (bukan placeholder)
3. **HTML Descriptions**: Service descriptions harus dalam format HTML dengan tags <h3>, <h4>, <ul>, <li>, <p>, <strong>, <br>
4. **FontAwesome Icons**: Gunakan format yang benar (contoh: "fa-solid fa-clock", "fa-brands fa-instagram")
5. **SEO**: Meta title max 60 karakter, meta description 120-160 karakter
6. **Image Descriptions**: Buat deskripsi gambar yang detail dan spesifik untuk Unsplash API (dalam Bahasa Inggris)
7. **Prices**: Buat variasi harga yang realistis sesuai market
8. **Dates**: Gunakan format YYYY-MM-DD
9. **No Placeholders**: Semua field harus diisi dengan data real, TIDAK BOLEH ada "Lorem ipsum" atau placeholder
10. **Duration Minutes**: SEMUA layanan WAJIB memiliki duration_minutes MINIMAL 5 menit. Bahkan add-on atau layanan tercepat tetap butuh waktu minimal 5-15 menit. Contoh: vitamin addon 15 menit, potong rambut 30 menit, smoothing 120 menit, facial 60 menit

## OUTPUT FORMAT

Generate data dalam struktur JSON yang PERSIS sesuai dengan schema berikut. Pastikan SEMUA field terisi lengkap:

\`\`\`json
{
  "business_profile": {
    "name": "${business_name}",
    "slogan": "<Generate tagline menarik>",
    "description_short": "<50-300 karakter>",
    "description_long": "<150-1000 karakter tentang bisnis, sejarah, visi-misi>",
    "established_year": "<Tahun berdiri yang realistis>",
    "total_customers": "<Angka + format, contoh: 5000+>",
    "total_services": "<Jumlah layanan>",
    "customer_satisfaction": "<Persentase, contoh: 98%>"
  },

  "contact_info": {
    "email": "${contact.email}",
    "phone": "${contact.phone || contact.whatsapp}",
    "whatsapp": "${contact.whatsapp}",
    "address_full": "${location.address}",
    "city": "${location.city}",
    "province": "${location.province}",
    "postal_code": "<Generate kode pos yang sesuai>",
    "maps_url": "https://maps.google.com/?q=${encodeURIComponent(business_name + ' ' + location.city)}",
    "working_hours": {
      "weekdays": "${working_hours.days}",
      "hours": "${working_hours.hours}",
      "off_days": "${working_hours.off_days || 'Sesuai hari libur nasional'}"
    }
  },

  "theme_settings": {
    "hero_title": "<Generate hero title yang compelling>",
    "hero_subtitle": "<Generate subtitle dengan CTA>",
    "primary_color": "${brand_colors?.primary || '#4F46E5'}",
    "secondary_color": "${brand_colors?.secondary || '#7C3AED'}",
    "copyright_text": "Copyright © ${new Date().getFullYear()} ${business_name} - All Rights Reserved"
  },

  "seo": {
    "meta_title": "<SEO optimized title max 60 char>",
    "meta_description": "<SEO description 120-160 char dengan keywords>",
    "meta_keywords": "<Comma-separated keywords>",
    "og_title": "<Open Graph title>",
    "og_description": "<OG description>",
    "og_image_description": "<Deskripsi untuk gambar OG dalam English untuk Unsplash>"
  },

  "categories": [
    // Generate 4-6 categories relevan dengan business type
    // PENTING: Categories TIDAK menggunakan icon, hanya image dari Unsplash
    {
      "name": "<Nama kategori>",
      "description": "<Deskripsi min 50 karakter>",
      "order": 1,
      "image_description": "<Detailed English description for Unsplash API>"
    }
  ],

  "services": [
    // Generate 10-15 services (expand dari input + add-ons)
    // Service descriptions harus RICH HTML dengan:
    // - <h3> untuk judul
    // - <h4> untuk sub-sections
    // - <ul><li> untuk lists
    // - <p> untuk paragraphs
    // - <strong> untuk emphasis
    // - Minimal 200-500 kata per service
    // PENTING: duration_minutes MINIMAL 5, umumnya 15-180 menit
    {
      "category": "<Nama kategori>",
      "name": "<Nama layanan>",
      "price": <harga>,
      "original_price": <harga asli jika ada diskon, atau null>,
      "duration_minutes": <durasi dalam menit, WAJIB >= 5. Contoh: vitamin addon 15, potong rambut 30, facial 60, smoothing 120, massage 90>,
      "slot_capacity": <kapasitas>,
      "is_addon": <true/false>,
      "video_url": "",
      "description_html": "<Rich HTML description>",
      "image_description": "<Detailed English description for Unsplash>",
      "popular_tag": <true untuk 3-4 layanan populer>,
      "discount_percentage": <0 jika tidak ada diskon>
    }
  ],

  "footer_features": [
    // Generate 6 footer features dengan icons
    {
      "icon": "fa-solid fa-clock",
      "title": "<Judul fitur>",
      "description": "<Deskripsi singkat>",
      "order": 1
    }
  ],

  "social_media": [
    // Generate complete social media dengan icons
    // Include: Instagram, Facebook, WhatsApp, Email, Google Maps, dan yang ada di input
    {
      "platform": "Instagram",
      "icon": "fa-brands fa-instagram",
      "url": "https://instagram.com/${social_media?.instagram?.replace('@', '') || business_name.toLowerCase().replace(/\s+/g, '')}",
      "username": "${social_media?.instagram || '@' + business_name.toLowerCase().replace(/\s+/g, '')}",
      "display_name": "Instagram",
      "color": "#E4405F",
      "order": 1,
      "primary": true
    }
  ],

  "why_choose_us": [
    // Generate 8 alasan memilih bisnis ini dengan icons dan images
    {
      "icon": "fa-solid fa-award",
      "title": "<Judul keunggulan>",
      "description": "<Deskripsi 100-500 karakter yang compelling>",
      "order": 1,
      "highlight": <true untuk 3-4 items penting>,
      "image_description": "<Detailed English description for AI illustration/icon generation, describe visual concept that represents this feature>"
    }
  ],

  "faqs": [
    // Generate 12 FAQ yang natural seperti pertanyaan customer asli
    {
      "question": "<Pertanyaan yang sering ditanyakan>",
      "answer": "<Jawaban lengkap dan informatif min 100 karakter>",
      "category": "<Kategori: Booking/Layanan/Pembayaran/Member/Promo>",
      "order": 1
    }
  ],

  "testimonials": [
    // Generate 8 testimoni dengan variasi profesi dan demografi Indonesia
    {
      "name": "<Nama lengkap yang natural>",
      "position": "<Profesi/pekerjaan>",
      "rating": 5,
      "avatar_description": "<English description for Unsplash portrait photo>",
      "text": "<Testimoni 100-500 karakter yang authentic dan natural>",
      "service_taken": "<Layanan yang diambil>",
      "date": "<YYYY-MM-DD dalam 6 bulan terakhir>",
      "verified": true,
      "order": 1
    }
  ],

  "website_copy": {
    "homepage": {
      "hero_title": "<Compelling hero title>",
      "hero_subtitle": "<Subtitle dengan value prop>",
      "hero_cta_primary": "Booking Sekarang",
      "hero_cta_secondary": "Lihat Layanan",
      "trust_badge_1": "<Contoh: 5000+ Customer Puas>",
      "trust_badge_2": "<Contoh: 9 Tahun Berpengalaman>",
      "trust_badge_3": "<Contoh: Staff Tersertifikasi>"
    },
    "newsletter": {
      "title": "Dapatkan Promo Eksklusif!",
      "subtitle": "<Call to action untuk subscribe>",
      "placeholder": "Masukkan email Anda",
      "button_text": "Subscribe Sekarang",
      "privacy_note": "Kami menghargai privasi Anda. Email tidak akan dibagikan."
    },
    "footer": {
      "description": "<Deskripsi bisnis min 100 karakter untuk footer>",
      "quick_links_title": "Quick Links",
      "services_title": "Layanan Kami",
      "contact_title": "Hubungi Kami",
      "follow_us_title": "Follow Us"
    }
  },

  "image_requirements": {
    "logo": {
      "description": "<English description for logo design>",
      "dimensions": "500x500px",
      "format": "PNG transparent"
    },
    "favicon": {
      "description": "<English description for favicon>",
      "dimensions": "64x64px",
      "format": "PNG or ICO"
    },
    "hero_banner": {
      "description": "<Detailed English description for hero banner photo>",
      "dimensions": "1920x1080px",
      "format": "JPG high quality"
    },
    "og_image": {
      "description": "<English description for OG image>",
      "dimensions": "1200x630px",
      "format": "JPG"
    },
    "newsletter_image": {
      "description": "<English description for newsletter section>",
      "dimensions": "800x600px",
      "format": "PNG or JPG"
    }
  },

  "booking_settings": {
    "slot_interval": 30,
    "advance_booking_days": 30,
    "min_booking_notice_hours": 2,
    "cancellation_policy_hours": 2,
    "cancellation_fee_percentage": 50,
    "auto_confirm_booking": false,
    "require_payment_upfront": false,
    "payment_options": ["Cash", "Transfer Bank", "E-wallet", "QRIS", "Kartu Debit/Kredit"],
    "payment_gateways": ["Midtrans", "Xendit"],
    "reminder_notification": {
      "whatsapp": true,
      "email": true,
      "sms": false,
      "reminder_hours_before": [24, 2]
    }
  },

  "business_hours": {
    // Generate realistic business hours based on working_hours input
    "monday": {"open": "09:00", "close": "20:00", "is_open": true},
    "tuesday": {"open": "09:00", "close": "20:00", "is_open": true},
    "wednesday": {"open": "09:00", "close": "20:00", "is_open": true},
    "thursday": {"open": "09:00", "close": "20:00", "is_open": true},
    "friday": {"open": "09:00", "close": "20:00", "is_open": true},
    "saturday": {"open": "09:00", "close": "20:00", "is_open": true},
    "sunday": {"open": "00:00", "close": "00:00", "is_open": false}
  },

  "promo_settings": {
    "current_promo": {
      "title": "<Judul promo menarik>",
      "description": "<Deskripsi promo>",
      "start_date": "<YYYY-MM-DD>",
      "end_date": "<YYYY-MM-DD>",
      "discount_services": ["<Nama layanan 1>", "<Nama layanan 2>"],
      "terms": "<Syarat dan ketentuan>"
    }
  }
}
\`\`\`

## QUALITY CHECKLIST

✅ Semua text dalam Bahasa Indonesia yang natural (kecuali image descriptions)
✅ Image descriptions dalam Bahasa Inggris untuk Unsplash API
✅ FontAwesome icons format benar (fa-solid/fa-brands)
✅ Service descriptions rich HTML min 200 kata
✅ FAQ dan testimonial terasa authentic dan natural
✅ Tidak ada placeholder atau lorem ipsum
✅ Prices realistis sesuai market
✅ SEO metadata optimized
✅ Dates dalam format YYYY-MM-DD
✅ All URLs valid
✅ Color codes valid hex format

Generate complete JSON sekarang!`;
}
