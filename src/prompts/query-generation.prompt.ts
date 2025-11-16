/**
 * Prompt for generating Imagen text-to-image prompts dynamically using AI
 */

import type { BookingBusiness } from '../schemas/booking-business.schema.js';

export function buildQueryGenerationPrompt(bookingData: BookingBusiness): string {
  const { business_profile, services, categories, testimonials, why_choose_us } = bookingData;

  return `# IMAGEN TEXT-TO-IMAGE PROMPT GENERATOR

You are an expert at crafting detailed, photorealistic text-to-image prompts for Google's Imagen 4.0 AI model.

Generate detailed image generation prompts for the following booking business:

**Business**: ${business_profile.name}
**Type**: ${business_profile.description_short}
**Target Customer**: Based on services and testimonials provided

---

## SERVICES TO FIND IMAGES FOR:

${services.map((s, i) => `${i + 1}. **${s.name}** (${s.category})
   Description: ${s.description_html.replace(/<[^>]*>/g, '').substring(0, 200)}...
   Image needed: ${s.image_description}`).join('\n\n')}

---

## CATEGORIES TO FIND IMAGES FOR:

${categories.map((c, i) => `${i + 1}. **${c.name}**
   Description: ${c.description}
   Image needed: ${c.image_description}`).join('\n\n')}

---

## TESTIMONIAL AVATARS NEEDED:

${testimonials.map((t, i) => `${i + 1}. **${t.name}** - ${t.position}
   Avatar needed: ${t.avatar_description}`).join('\n\n')}

---

## WHY CHOOSE US IMAGES NEEDED:

${why_choose_us.map((w, i) => `${i + 1}. **${w.title}**
   Description: ${w.description}
   Image needed: ${w.image_description}`).join('\n\n')}

---

## IMAGEN PROMPT REQUIREMENTS:

1. **Language**: All prompts MUST be in English only
2. **Structure**: Follow SUBJECT → CONTEXT/BACKGROUND → STYLE structure
3. **Length**: Detailed and descriptive (max 480 tokens) - longer is better than short
4. **Demographics**: Consider Asian/Indonesian people and settings where applicable
5. **Photorealistic**: Use photography modifiers for high-quality professional images
6. **Specificity**: Be descriptive and detailed - avoid generic prompts

## PROMPT STRUCTURE (IMPORTANT):

Every prompt MUST follow this structure:

**[SUBJECT]** + **[CONTEXT & BACKGROUND]** + **[PHOTOGRAPHY STYLE & MODIFIERS]**

Example:
- SUBJECT: "A professional Indonesian woman in her 30s getting a hair treatment"
- CONTEXT: "in a modern, bright, clean beauty salon with elegant interior design"
- STYLE: "professional studio photography, natural lighting, 35mm lens, shallow depth of field, high detail, 4K quality"

**FULL PROMPT**: "A professional Indonesian woman in her 30s getting a hair treatment in a modern, bright, clean beauty salon with elegant interior design, professional studio photography, natural lighting, 35mm lens, shallow depth of field, high detail, 4K quality"

## PHOTOGRAPHY MODIFIERS BY IMAGE TYPE:

### For PORTRAITS (testimonials, people):
- Use: "35mm portrait", "50mm lens", "film noir", "depth of field", "bokeh"
- Lighting: "natural lighting", "golden hour", "soft light"
- Quality: "4K", "HDR", "professional photography", "studio photo"
- Example: "portrait of an Indonesian businesswoman in her 30s, confident professional smile, office background, 35mm portrait, natural lighting, depth of field, 4K HDR quality"

### For SERVICES/OBJECTS (close-ups, treatments):
- Use: "macro lens 60-105mm", "close-up photo", "high detail", "precise focusing"
- Lighting: "controlled lighting", "studio lighting", "soft shadows"
- Quality: "4K", "professional product photography", "sharp focus"
- Example: "close-up photo of professional manicure process, gel polish application on elegant hands, macro lens 100mm, controlled studio lighting, high detail, sharp focus, 4K quality"

### For INTERIORS/SPACES (categories, hero):
- Use: "wide angle 24mm", "architectural photography", "interior design"
- Lighting: "natural light through windows", "bright and airy", "well-lit"
- Quality: "4K", "professional interior photography", "clean composition"
- Example: "modern beauty salon interior with elegant furniture and decor, bright and welcoming atmosphere, natural light through large windows, wide angle 24mm, professional interior photography, 4K quality"

### For LANDSCAPES/WIDE SHOTS (hero banners):
- Use: "wide angle 10-24mm", "landscape photography", "expansive view"
- Lighting: "golden hour", "dramatic lighting", "natural daylight"
- Quality: "4K", "HDR", "professional photography", "sharp focus"

### For WHY CHOOSE US / FEATURE ILLUSTRATIONS:
- Use: "isometric illustration", "modern flat design", "colorful icon", "3D render"
- Style: "minimalist", "professional", "clean design", "vibrant colors"
- Quality: "high resolution", "vector style", "detailed illustration", "professional graphic design"
- Example: "isometric 3D illustration of professional certificate award with ribbon, modern flat design style, vibrant blue and gold colors, clean minimalist composition, high resolution professional graphic"

### For UI/UX ILLUSTRATIONS (Contact, Success, No Data, Refer, Auth):
- Use: "modern illustration", "friendly character", "clean UI design", "isometric 3D"
- Style: "colorful", "welcoming", "professional but friendly", "minimalist"
- Colors: "vibrant but professional", "brand-friendly colors"
- Quality: "high resolution", "vector style", "detailed illustration"
- Example: "modern illustration of happy customer receiving confirmation message on smartphone, friendly colorful style with Indonesian person, clean minimalist design, vibrant blue and green tones, high resolution vector-style illustration"

### For LOGO DESIGN:
- Use: "modern logo design", "minimalist logo", "professional branding"
- Style: "clean", "memorable", "versatile", "scalable"
- Elements: Consider business type (salon, gym, spa, etc.)
- Quality: "vector style", "professional", "high resolution", "suitable for all sizes"
- Example: "modern minimalist logo for Indonesian pilates studio, elegant typography with abstract reformer machine icon, clean professional design in navy blue and gold, vector style, suitable for business branding"

### For OPEN GRAPH / SOCIAL MEDIA:
- Use: "social media banner", "promotional graphic", "cover image"
- Dimensions: "wide format suitable for 1200x630"
- Style: "eye-catching", "professional", "branded"
- Content: Show business atmosphere, services, or facilities
- Quality: "4K", "high resolution", "sharp", "vibrant colors"
- Example: "professional social media banner showing modern Indonesian beauty salon interior with happy customers and staff, bright welcoming atmosphere, clean professional composition, business branding visible, 4K quality wide format"

## GOOD IMAGEN PROMPT EXAMPLES:

**Service Image:**
"Professional spa therapist performing a relaxing stone massage therapy on an Indonesian woman in her 30s, peaceful spa treatment room with soft ambient lighting and natural decor elements, close-up shot capturing hands and smooth stones, 60mm macro lens, controlled lighting, high detail, soft focus background, 4K professional photography"

**Category Image:**
"Modern Indonesian beauty salon interior showcasing hair styling station with contemporary furniture, bright and welcoming atmosphere with large mirrors and elegant decor, Asian clientele visible in background, wide angle 24mm architectural photography, natural lighting through windows, clean professional composition, 4K HDR quality"

**Portrait/Testimonial:**
"Professional portrait of a satisfied Indonesian female customer in her late 20s, genuine happy smile after beauty treatment, modern salon background with soft bokeh, 50mm portrait lens, natural window lighting, shallow depth of field, warm tones, professional studio photography, 4K quality"

**Hero Banner:**
"Elegant modern beauty salon reception area in Indonesia, luxurious and inviting atmosphere with contemporary interior design, professional staff greeting clients warmly, bright natural lighting creating welcoming ambiance, wide angle 35mm lens, professional commercial photography, sharp focus, 4K HDR quality"

## BAD PROMPT EXAMPLES (TOO SHORT/GENERIC):

❌ "hair salon" (too generic, no context or style)
❌ "woman getting haircut" (too simple, no details)
❌ "spa treatment room" (lacks subject, context, and photography details)
❌ "manicure hands" (too short, missing crucial details)

---

## OUTPUT FORMAT:

Generate detailed Imagen prompts in JSON format following the SUBJECT + CONTEXT + STYLE structure:

\`\`\`json
{
  "services": [
    {
      "serviceName": "${services[0]?.name}",
      "query": "<detailed Imagen prompt with subject, context/background, and photography style modifiers>"
    }
    // ... for all services (use appropriate photography modifiers for close-up service images)
  ],
  "categories": [
    {
      "categoryName": "${categories[0]?.name}",
      "query": "<detailed Imagen prompt for category with subject, context, and style>"
    }
    // ... for all categories (use wide-angle interior photography modifiers)
  ],
  "testimonials": [
    {
      "profile": "${testimonials[0]?.name} - ${testimonials[0]?.position}",
      "query": "<detailed portrait prompt with subject, context, and portrait photography modifiers>"
    }
    // ... for all testimonials (use 35-50mm portrait photography modifiers)
  ],
  "why_choose_us": [
    {
      "title": "${why_choose_us[0]?.title}",
      "query": "<detailed illustration/icon prompt with modern design style and vibrant colors>"
    }
    // ... for all why choose us points (use isometric/flat design illustration style)
  ],
  "hero": "<detailed wide-angle hero image prompt with subject, context, and professional photography style>",
  "newsletter": "<detailed image prompt for newsletter section with appropriate modifiers>",

  // Additional landing page images - use friendly, modern illustration style
  "contact_us": "<friendly illustration for contact page showing customer support or communication>",
  "booking_success": "<celebration illustration showing successful booking confirmation with happy customer>",
  "no_data": "<friendly empty state illustration showing no results or empty list>",
  "refer_earn": "<engaging illustration for referral program showing people sharing and earning rewards>",
  "auth_page": "<welcoming illustration for login/register page showing secure authentication>",
  "app_logo": "<modern professional logo design for ${business_profile.name} reflecting ${business_profile.description_short}>",
  "og_image": "<professional social media banner showcasing business atmosphere and services>"
}
\`\`\`

## IMPORTANT REMINDERS:

1. **Make prompts DETAILED** - Use 30-80 words per prompt, NOT 5-10 words
2. **Always include**: Subject + Context/Background + Photography modifiers
3. **Use appropriate lens/camera settings** for each image type
4. **Include lighting details** (natural, studio, golden hour, etc.)
5. **Add quality modifiers** (4K, HDR, professional photography, etc.)
6. **Consider Indonesian/Asian context** for people and settings
7. **Match the business type and vibe** in every prompt

Generate the complete JSON with detailed, photorealistic Imagen prompts now!`;
}
