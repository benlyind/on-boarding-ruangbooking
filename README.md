# 🚀 RuangBooking Auto-Setup Service

**Auto-generate complete booking business data using Gemini AI 2.0 Flash + Unsplash API**

Generate a complete, production-ready booking website setup in **< 90 seconds** with **150+ data fields** and **22 optimized images** - all for just **$0.005 per setup** (0.5 cents)!

---

## 📋 Table of Contents

- [Features](#-features)
- [Quick Start](#-quick-start)
- [API Usage](#-api-usage)
- [Architecture](#-architecture)
- [Cost Analysis](#-cost-analysis)
- [Environment Setup](#-environment-setup)
- [Development](#-development)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Examples](#-examples)

---

## ✨ Features

### 🤖 AI-Powered Data Generation
- **Gemini 2.0 Flash**: 97% cheaper than Claude AI
- **150+ fields** auto-generated with realistic, natural Indonesian content
- **Zero placeholders**: All content is production-ready

### 🖼️ Automated Image Fetching
- **22 images** automatically fetched from Unsplash
- **AI-generated search queries** for maximum relevance
- **Optimized WebP format** with 85% quality
- Multiple sizes: Services (1080x624), Categories (1080x1080), Avatars (512x512), Hero (1920x1080)

### 📊 Complete Business Setup
- ✅ Business Profile & Contact Info
- ✅ 4-6 Service Categories with descriptions
- ✅ 10-15 Services with rich HTML descriptions
- ✅ 12+ FAQs (natural questions)
- ✅ 8+ Testimonials (varied demographics)
- ✅ 8+ "Why Choose Us" items with FontAwesome icons
- ✅ 6+ Footer Features with FontAwesome icons
- ✅ 8+ Social Media Links with icons
- ✅ Complete SEO metadata (title, description, keywords, OG tags)
- ✅ Booking settings & business hours
- ✅ Promo configuration

### ⚡ Performance
- **< 90 seconds** total generation time
- **Parallel processing** for maximum speed
- **Smart batching** to optimize API calls

### 💰 Cost-Effective
- **$0.0042** per setup (AI costs)
- **Free** Unsplash images (50 requests/hour)
- **97% cheaper** than Claude AI alternative

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 20+ and npm 10+
- **Gemini API Key** (get from [Google AI Studio](https://ai.google.dev/))
- **Unsplash API Key** (get from [Unsplash Developers](https://unsplash.com/developers))

### Installation

```bash
# Clone or download the project
cd ruangbooking-auto-setup

# Install dependencies
npm install

# Copy environment template
cp .env.example .env

# Edit .env and add your API keys
nano .env  # or use your favorite editor
```

### Configure Environment

Edit `.env` file:

```env
# Required
GEMINI_API_KEY=your_gemini_api_key_here
UNSPLASH_ACCESS_KEY=your_unsplash_access_key_here

# Optional (defaults shown)
PORT=3000
NODE_ENV=development
IMAGE_QUALITY=85
```

### Start the Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm run build
npm start
```

Server will start at `http://localhost:3000`

---

## 📡 API Usage

### POST /api/generate-setup

Generate complete booking business setup.

#### Request Body

```json
{
  "business_type": "salon_kecantikan",
  "business_name": "Salon Cantik Prima",
  "location": {
    "city": "Jakarta Selatan",
    "province": "DKI Jakarta",
    "address": "Jl. Sudirman No. 123, Kebayoran Baru"
  },
  "contact": {
    "whatsapp": "081234567890",
    "email": "info@saloncantik.com"
  },
  "working_hours": {
    "days": "Senin - Sabtu",
    "hours": "09:00 - 20:00"
  },
  "services": [
    {
      "name": "Potong Rambut Wanita",
      "price": 50000,
      "duration": 30,
      "capacity": 2
    },
    {
      "name": "Smoothing + Vitamin",
      "price": 350000,
      "duration": 120,
      "capacity": 1
    }
  ],
  "target_customer": "Wanita 20-45 tahun kelas menengah",
  "brand_vibe": "friendly_welcoming",
  "unique_selling_point": "Salon terlengkap dengan harga terjangkau"
}
```

See `examples/sample-salon-input.json` for complete example.

#### Response

```json
{
  "success": true,
  "data": {
    "businessProfile": { ... },
    "contactInfo": { ... },
    "categories": [ ... ],
    "services": [ ... ],
    "faqs": [ ... ],
    "testimonials": [ ... ],
    "images": {
      "services": [
        {
          "serviceName": "Potong Rambut Wanita",
          "url": "https://images.unsplash.com/...",
          "base64": "data:image/webp;base64,...",
          "author": "Photographer Name",
          "authorUrl": "https://unsplash.com/@photographer"
        }
      ],
      "categories": [ ... ],
      "testimonials": [ ... ],
      "hero": { ... }
    },
    "metadata": {
      "generatedAt": "2025-01-16T10:30:00Z",
      "processingTime": 87.5,
      "totalCost": 0.0051,
      "totalTokens": 12453,
      "totalImagesSizeMB": 8.3
    }
  }
}
```

#### cURL Example

```bash
curl -X POST http://localhost:3000/api/generate-setup \
  -H "Content-Type: application/json" \
  -d @examples/sample-salon-input.json
```

#### JavaScript Example

```javascript
const response = await fetch('http://localhost:3000/api/generate-setup', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    business_type: 'salon_kecantikan',
    business_name: 'Salon Cantik Prima',
    location: {
      city: 'Jakarta Selatan',
      province: 'DKI Jakarta',
      address: 'Jl. Sudirman No. 123'
    },
    contact: {
      whatsapp: '081234567890',
      email: 'info@saloncantik.com'
    },
    working_hours: {
      days: 'Senin - Sabtu',
      hours: '09:00 - 20:00'
    },
    services: [
      { name: 'Potong Rambut', price: 50000, duration: 30 },
      { name: 'Smoothing', price: 350000, duration: 120 }
    ],
    target_customer: 'Wanita 20-45 tahun',
    brand_vibe: 'friendly_welcoming',
    unique_selling_point: 'Salon terlengkap dengan harga terjangkau'
  })
});

const data = await response.json();
console.log(data);
```

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Express API Server                    │
└─────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│               Orchestrator Service                       │
│  (Coordinates all services)                             │
└─────────────────────────────────────────────────────────┘
          │                  │                  │
          ▼                  ▼                  ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│   Gemini     │  │  Unsplash    │  │    Image     │
│   Service    │  │   Service    │  │  Processor   │
└──────────────┘  └──────────────┘  └──────────────┘
      │                  │                  │
      ▼                  ▼                  ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│  Gemini 2.0  │  │  Unsplash    │  │    Sharp     │
│    Flash     │  │     API      │  │   Library    │
└──────────────┘  └──────────────┘  └──────────────┘
```

### Services

1. **GeminiService**: AI data generation using Vercel AI SDK + Gemini 2.0 Flash
2. **UnsplashService**: Image fetching from Unsplash with parallel requests
3. **ImageProcessorService**: Image download, resize, optimize using Sharp
4. **OrchestratorService**: Coordinates all services and manages workflow

---

## 💰 Cost Analysis

### Per Setup Cost

| Component | Cost | Notes |
|-----------|------|-------|
| Gemini 2.0 Flash (data) | $0.0042 | 2K input + 10K output tokens |
| Gemini 2.0 Flash (queries) | $0.0008 | 500 input + 500 output |
| Unsplash API | $0.00 | Free tier (50 req/hour) |
| Image Processing | $0.0001 | Compute cost |
| **Total** | **$0.0051** | **~0.5 cents per setup** |

### Monthly Projections

| Volume | Cost | Revenue @ $10/setup | Profit Margin |
|--------|------|---------------------|---------------|
| 100 | $0.51 | $1,000 | 99.95% |
| 1,000 | $5.10 | $10,000 | 99.95% |
| 10,000 | $51 | $100,000 | 99.95% |

### vs. Claude AI

- **Gemini 2.0 Flash**: $0.0051 per setup
- **Claude Sonnet 4.5**: $0.156 per setup
- **Savings**: **97% cheaper**

---

## 🔧 Environment Setup

### Required Variables

```env
GEMINI_API_KEY=your_gemini_api_key_here
UNSPLASH_ACCESS_KEY=your_unsplash_access_key_here
```

### Optional Variables

```env
# Server
PORT=3000
NODE_ENV=development

# Image Processing
IMAGE_QUALITY=85
IMAGE_FORMAT=webp
MAX_IMAGE_DOWNLOAD_SIZE_MB=10

# Rate Limiting
RATE_LIMIT_WINDOW_MS=3600000
RATE_LIMIT_MAX_REQUESTS=10

# CORS
CORS_ORIGIN=http://localhost:3000,http://localhost:5173

# Logging
LOG_LEVEL=info
```

### Getting API Keys

#### Gemini API Key
1. Go to [Google AI Studio](https://ai.google.dev/)
2. Click "Get API Key"
3. Create new API key or use existing
4. Copy the key

#### Unsplash Access Key
1. Go to [Unsplash Developers](https://unsplash.com/developers)
2. Register your application
3. Copy "Access Key" from your app dashboard

---

## 🛠️ Development

### Project Structure

```
ruangbooking-auto-setup/
├── src/
│   ├── config/
│   │   └── env.config.ts        # Environment configuration
│   ├── schemas/
│   │   ├── booking-business.schema.ts  # Main data schema (150+ fields)
│   │   └── vendor-input.schema.ts      # Input validation schema
│   ├── services/
│   │   ├── gemini.service.ts           # Gemini AI integration
│   │   ├── unsplash.service.ts         # Unsplash API
│   │   ├── image-processor.service.ts  # Sharp image processing
│   │   └── orchestrator.service.ts     # Main coordinator
│   ├── prompts/
│   │   ├── data-generation.prompt.ts   # AI data generation prompt
│   │   └── query-generation.prompt.ts  # Unsplash query prompt
│   ├── routes/
│   │   └── generate.route.ts           # API routes
│   ├── types/
│   │   └── index.ts                    # TypeScript types
│   └── server.ts                       # Express server
├── examples/
│   └── sample-salon-input.json         # Sample input
├── tests/
│   ├── unit/
│   └── integration/
├── package.json
├── tsconfig.json
├── .env.example
└── README.md
```

### Scripts

```bash
# Development
npm run dev          # Start with auto-reload

# Build
npm run build        # Compile TypeScript

# Production
npm start            # Run compiled code

# Testing
npm test             # Run all tests
npm run test:unit    # Unit tests only
npm run test:integration  # Integration tests
```

---

## 🧪 Testing

### Test with Sample Data

```bash
# Start the server
npm run dev

# In another terminal, send test request
curl -X POST http://localhost:3000/api/generate-setup \
  -H "Content-Type: application/json" \
  -d @examples/sample-salon-input.json
```

### Expected Output

```
═══════════════════════════════════════════════════════
🚀 STARTING COMPLETE SETUP GENERATION
═══════════════════════════════════════════════════════
Business: Salon Cantik Prima (salon_kecantikan)
Location: Jakarta Selatan, DKI Jakarta
Services: 8 main services
═══════════════════════════════════════════════════════

📝 STEP 1/4: Generating booking data with Gemini AI...
[Gemini] Generating complete booking business data...
[Gemini] ✅ Data generated successfully in 8.2s
[Gemini] 📊 Tokens: 2145 input + 10234 output = 12379 total
[Gemini] 💰 Cost: $0.004308

🖼️  STEP 2/4: Fetching images from Unsplash...
[Unsplash] Fetching 22 images...
[Unsplash] ✅ All images fetched successfully in 12.3s

⚙️  STEP 3/4: Processing and optimizing images...
[ImageProcessor] Processing 22 images...
[ImageProcessor] ✅ All images processed in 18.7s

🎉 STEP 4/4: Finalizing...

═══════════════════════════════════════════════════════
✅ COMPLETE SETUP GENERATION FINISHED SUCCESSFULLY
═══════════════════════════════════════════════════════
⏱️  Total Processing Time: 87.5s
💰 AI Cost: $0.005124
📊 Tokens Used: 12,379
🖼️  Images Generated: 22
📦 Total Images Size: 8.3MB
═══════════════════════════════════════════════════════
```

---

## 🚢 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables
vercel env add GEMINI_API_KEY
vercel env add UNSPLASH_ACCESS_KEY
```

### AWS Lambda

Use [AWS SAM](https://aws.amazon.com/serverless/sam/) or [Serverless Framework](https://www.serverless.com/)

### Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

---

## 📚 Examples

See `examples/` directory for:
- `sample-salon-input.json` - Salon kecantikan example
- More examples coming soon!

---

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📄 License

MIT License - see LICENSE file for details

---

## 💬 Support

For questions or issues:
- Open an issue on GitHub
- Email: support@ruangbooking.com

---

## 🎉 Credits

- **AI**: Google Gemini 2.0 Flash
- **Images**: Unsplash API
- **Framework**: Vercel AI SDK
- **Image Processing**: Sharp
- **Built with**: TypeScript, Express, Zod

---

**Made with ❤️ for the RuangBooking platform**
