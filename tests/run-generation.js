/**
 * Run Generation Script
 * Direct test script to run generation without API server
 */

import { readFile } from 'fs/promises';
import dotenv from 'dotenv';
import { OrchestratorService } from '../dist/services/orchestrator.service.js';
import { vendorInputSchema } from '../dist/schemas/vendor-input.schema.js';

// Load environment variables
dotenv.config();

async function runGeneration() {
  try {
    const filePath = process.argv[2];

    if (!filePath) {
      console.error('❌ Usage: node run-generation.js <path-to-json>');
      process.exit(1);
    }

    console.log(`📄 Reading input file: ${filePath}\n`);
    const fileContent = await readFile(filePath, 'utf-8');
    const data = JSON.parse(fileContent);

    console.log('🔍 Validating input schema...\n');
    const validatedInput = vendorInputSchema.parse(data);

    console.log('✅ Input validation passed!\n');
    console.log('═'.repeat(80));
    console.log('Starting generation process...');
    console.log('═'.repeat(80));
    console.log('');

    // Initialize orchestrator
    const orchestrator = new OrchestratorService();

    // Validate vendor input
    const validation = orchestrator.validateVendorInput(validatedInput);
    if (!validation.valid) {
      console.error('❌ Vendor input validation failed:');
      console.error(validation.errors);
      process.exit(1);
    }

    console.log('✅ Vendor input validation passed!\n');

    // Run generation
    const result = await orchestrator.generateCompleteSetup(validatedInput);

    if (!result.success) {
      console.error('\n❌ Generation failed:', result.error);
      process.exit(1);
    }

    console.log('\n' + '═'.repeat(80));
    console.log('✅ GENERATION COMPLETED SUCCESSFULLY!');
    console.log('═'.repeat(80));
    console.log(`\n📊 Results:`);
    console.log(`- Business: ${result.data.bookingData.business_profile.name}`);
    console.log(`- Categories: ${result.data.bookingData.categories.length}`);
    console.log(`- Services: ${result.data.bookingData.services.length}`);
    console.log(`- Testimonials: ${result.data.bookingData.testimonials.length}`);
    console.log(`- FAQs: ${result.data.bookingData.faqs.length}`);
    console.log(`- Why Choose Us: ${result.data.bookingData.why_choose_us.length}`);

    console.log(`\n💰 Costs:`);
    console.log(`- Total Cost: $${result.data.metadata.totalCost.toFixed(2)}`);
    console.log(`- Imagen Cost: $${result.data.metadata.imagenCost.toFixed(2)}`);
    console.log(`- Total Tokens: ${result.data.metadata.totalTokens.toLocaleString()}`);

    console.log(`\n⏱️  Performance:`);
    console.log(`- Processing Time: ${result.data.metadata.processingTime.toFixed(2)}s`);
    console.log(`- Total Images: ${result.data.metadata.imagenRequestsUsed}`);
    console.log(`- Total Images Size: ${result.data.metadata.totalImagesSizeMB.toFixed(2)} MB`);

    if (result.data.fileExport) {
      console.log(`\n📁 Files Exported:`);
      console.log(`- Output Directory: ${result.data.fileExport.outputDir}`);
      console.log(`- Images: ${result.data.fileExport.imageStats.total}`);
      console.log(`  - Categories: ${result.data.fileExport.imageStats.categories}`);
      console.log(`  - Services: ${result.data.fileExport.imageStats.services}`);
      console.log(`  - Testimonials: ${result.data.fileExport.imageStats.testimonials}`);
      console.log(`  - Other: ${result.data.fileExport.imageStats.other}`);
    }

    console.log('\n✅ All done!\n');

  } catch (error) {
    console.error('\n❌ Error:', error.message);
    if (error.errors) {
      console.error('\nValidation errors:');
      error.errors.forEach((err) => {
        console.error(`  - ${err.path.join('.')}: ${err.message}`);
      });
    }
    process.exit(1);
  }
}

runGeneration();
