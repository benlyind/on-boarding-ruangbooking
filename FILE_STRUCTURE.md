# 📁 Project File Structure

## 🗂️ Organized Structure

```
ruangbooking-auto-setup/
│
├── 📄 README.md                    # Main project documentation
├── 📄 FILE_STRUCTURE.md            # This file - project structure guide
├── 📄 package.json                 # NPM dependencies
├── 📄 tsconfig.json                # TypeScript configuration
├── 📄 .env                         # Environment variables (GEMINI_API_KEY, etc)
│
├── 📂 src/                         # Source code (TypeScript)
│   ├── 📄 server.ts                # Express API server entry point
│   ├── 📂 config/                  # Configuration files
│   ├── 📂 routes/                  # API routes
│   ├── 📂 services/                # Business logic services
│   │   ├── gemini.service.v2.ts    # Gemini AI integration
│   │   ├── imagen.service.ts       # Imagen 4.0 image generation
│   │   ├── imagen-processor.service.ts  # Image processing (Sharp)
│   │   ├── file-export.service.ts  # Export to files
│   │   └── orchestrator.service.ts # Main orchestration
│   ├── 📂 schemas/                 # Zod validation schemas
│   │   ├── vendor-input.schema.ts  # Input validation
│   │   └── booking-business.schema.ts  # Output validation
│   └── 📂 prompts/                 # AI prompts
│       ├── data-generation.prompt.ts    # Gemini data generation
│       └── query-generation.prompt.ts   # Imagen query generation
│
├── 📂 dist/                        # Compiled JavaScript (auto-generated)
│   └── (same structure as src/)
│
├── 📂 examples/                    # 🎯 Sample JSON inputs (START HERE!)
│   ├── 📄 README.md                # **📖 Complete guide: How to fill JSON**
│   ├── 📄 INDEX.md                 # Quick navigation & file list
│   ├── 📄 template-blank.json      # ✅ Blank template (copy & edit)
│   ├── 📄 salon-kecantikan.json    # ✅ Sample: Bella Beauty Salon
│   ├── 📄 barbershop.json          # ✅ Sample: Kings Barbershop
│   ├── 📄 gym-pilates.json         # ✅ Sample: Tata Studio Pilates
│   └── 📂 deprecated/              # ⚠️ Old samples (don't use)
│       ├── 📄 README.md            # Why deprecated
│       ├── sampel-pilates.json     # (Had 8 schema errors)
│       ├── sample-gym-input.json   # (Old format)
│       └── sample-salon-input.json # (Old format)
│
├── 📂 Docs/                        # 📚 Technical documentation
│   ├── 📄 IMPLEMENTATION_NOTES.md  # Implementation details
│   ├── 📄 PRE_GENERATION_CHECKLIST.md  # Pre-generation audit
│   ├── 📄 ASPECT_RATIO_VERIFICATION.md # Image aspect ratio check
│   ├── 📄 ASPECT_RATIO_FINAL.md    # Final aspect ratio validation
│   ├── 📄 SAMPEL_PILATES_FIXES.md  # Pilates sample error fixes
│   ├── 📄 SAMPLE_JSON_CREATED.md   # Sample creation documentation
│   ├── 📄 image-size-audit.md      # Image size audit
│   └── 📄 image-promopt.txt        # Image prompt templates
│
├── 📂 outputs/                     # Generated output (auto-created)
│   └── [business-name-date]/      # Each generation creates folder
│       ├── 📄 data.json            # Complete business data
│       ├── 📄 summary.txt          # Generation summary
│       └── 📂 images/              # All generated images
│           ├── categories/
│           ├── services/
│           ├── testimonials/
│           ├── why-choose-us/
│           └── other/
│
├── 📂 tests/                       # Tests (if any)
│
└── 📂 node_modules/                # NPM packages (auto-generated)
```

---

## 🎯 Quick Navigation

### For Users (Business Owners):

1. **Start Here**: `examples/README.md`
   - Complete guide how to fill vendor input JSON
   - Explains every field with examples

2. **Choose Template**:
   - `examples/template-blank.json` (blank template)
   - OR copy similar sample (salon, barbershop, gym)

3. **See Examples**: `examples/INDEX.md`
   - List of all available samples
   - Quick start guide

### For Developers:

1. **Implementation**: `Docs/IMPLEMENTATION_NOTES.md`
2. **Pre-Generation Check**: `Docs/PRE_GENERATION_CHECKLIST.md`
3. **Schema Validation**: `src/schemas/vendor-input.schema.ts`
4. **Services**: `src/services/`
5. **API Routes**: `src/routes/generate.route.ts`

---

## 📊 File Categories

### ✅ Ready to Use (examples/)
- `README.md` - **MUST READ**: Complete JSON guide
- `INDEX.md` - Quick navigation
- `template-blank.json` - Copy this
- `*-kecantikan.json`, `barbershop.json`, `gym-pilates.json` - Validated samples

### 📚 Documentation (Docs/)
- Technical docs for developers
- Implementation notes
- Validation checklists
- Audit reports

### ⚠️ Deprecated (examples/deprecated/)
- Old samples with schema errors
- **DO NOT USE** - reference only

### 💻 Source Code (src/)
- TypeScript source
- Services, schemas, prompts
- API routes & server

### 📦 Generated (dist/, outputs/)
- Auto-generated files
- Don't edit manually

---

## 🚀 Common Workflows

### Create New Business Setup:

```bash
# 1. Copy template
cp examples/template-blank.json my-business.json

# 2. Edit with your business data
nano my-business.json

# 3. Validate (optional)
node test-schema.js my-business.json

# 4. Submit to API
curl -X POST http://localhost:3000/api/generate-setup \
  -H "Content-Type: application/json" \
  -d @my-business.json
```

### Run Development Server:

```bash
npm run dev        # Development mode with hot reload
npm run build      # Build TypeScript
npm start          # Production mode
```

---

## 📝 File Naming Conventions

### Examples:
- `template-blank.json` - Template files
- `[business-type].json` - Business type based (salon-kecantikan.json)
- `[brand-name].json` - Brand based (gym-pilates.json)

### Documentation:
- `UPPERCASE.md` - Important docs (README.md, INDEX.md)
- `[topic]-[detail].md` - Specific docs (image-size-audit.md)

---

## 🔍 Find What You Need

| Need | Look Here |
|------|-----------|
| How to fill JSON? | `examples/README.md` |
| Sample JSON? | `examples/*.json` |
| API documentation? | `README.md` |
| Schema validation? | `src/schemas/vendor-input.schema.ts` |
| How image generation works? | `src/services/imagen.service.ts` |
| Pre-generation checklist? | `Docs/PRE_GENERATION_CHECKLIST.md` |
| Generated outputs? | `outputs/[business-name]/` |

---

## 💡 Tips

1. **Always start with** `examples/README.md`
2. **Use templates** - don't create from scratch
3. **Validate before submit** - save time & money
4. **Check Docs/** - for technical details
5. **Ignore deprecated/** - old files only

---

**Last Updated**: 2025-11-16
**Structure Status**: ✅ Organized & Clean
