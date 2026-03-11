/**
 * AWS Lambda Handler for React to WordPress Theme Conversion
 * 
 * Input: { zipUrl: "https://s3.../project.zip" }
 * Output: { downloadUrl: "https://s3.../wordpress-theme.zip", stats: {...} }
 */

import { S3 } from 'aws-sdk';
import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import { downloadAndExtract } from './src/utils/file-manager.js';
import { analyzeProject } from './src/analyzers/project-analyzer.js';
import { convertComponents } from './src/converters/component-converter.js';
import { extractJavaScript } from './src/converters/javascript-extractor.js';
import { buildCSS } from './src/builders/css-builder.js';
import { copyAssets } from './src/utils/asset-copier.js';
import { generateWordPressTheme } from './src/generators/theme-generator.js';
import { createZip, uploadToS3 } from './src/utils/file-manager.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const s3 = new S3();

export const handler = async (event) => {
  const startTime = Date.now();
  let tempDir = null;
  let outputDir = null;
  
  try {
    console.log('🚀 Starting React to WordPress conversion...');
    console.log('Input:', JSON.stringify(event, null, 2));
    
    // Parse input
    const body = typeof event.body === 'string' ? JSON.parse(event.body) : event;
    const { zipUrl } = body;
    
    if (!zipUrl) {
      throw new Error('Missing required parameter: zipUrl');
    }
    
    // Create temporary directories
    tempDir = path.join('/tmp', `react-${Date.now()}`);
    outputDir = path.join('/tmp', `wordpress-${Date.now()}`);
    await fs.ensureDir(tempDir);
    await fs.ensureDir(outputDir);
    
    console.log('📦 Temp directories created:', { tempDir, outputDir });
    
    // Step 1: Download and extract React project
    console.log('\n📥 Step 1: Downloading and extracting project...');
    const extractedPath = await downloadAndExtract(zipUrl, tempDir);
    console.log('✓ Project extracted to:', extractedPath);
    
    // Step 2: Analyze project structure
    console.log('\n🔍 Step 2: Analyzing project...');
    const projectData = await analyzeProject(extractedPath);
    console.log('✓ Analysis complete:', {
      components: projectData.components.length,
      cssFiles: projectData.cssFiles.length,
      assets: projectData.assets.length,
      hasTailwind: projectData.hasTailwind
    });
    
    // Step 3: Convert React components to PHP
    console.log('\n🔄 Step 3: Converting components to PHP...');
    const phpTemplates = await convertComponents(projectData, extractedPath, outputDir);
    console.log('✓ Converted', phpTemplates.length, 'components to PHP templates');
    
    // Step 4: Extract and convert JavaScript
    console.log('\n📝 Step 4: Extracting JavaScript...');
    const jsCode = await extractJavaScript(projectData, extractedPath);
    await fs.writeFile(path.join(outputDir, 'assets', 'js', 'main.js'), jsCode);
    console.log('✓ JavaScript extracted and converted');
    
    // Step 5: Build CSS with Tailwind (CRITICAL STEP!)
    console.log('\n🎨 Step 5: Building CSS with Tailwind...');
    const cssResult = await buildCSS(projectData, extractedPath, outputDir);
    console.log('✓ CSS built successfully:', cssResult);
    
    // Step 6: Copy assets
    console.log('\n📁 Step 6: Copying assets...');
    const copiedAssets = await copyAssets(projectData, extractedPath, outputDir);
    console.log('✓ Copied', copiedAssets.length, 'assets');
    
    // Step 7: Generate WordPress theme files
    console.log('\n🎯 Step 7: Generating WordPress theme...');
    await generateWordPressTheme(projectData, phpTemplates, outputDir);
    console.log('✓ WordPress theme generated');
    
    // Step 8: Verify critical files
    console.log('\n✅ Step 8: Verifying theme...');
    const verification = await verifyTheme(outputDir);
    if (!verification.valid) {
      throw new Error('Theme verification failed: ' + verification.errors.join(', '));
    }
    console.log('✓ Theme verified successfully');
    
    // Step 9: Create and upload zip
    console.log('\n📦 Step 9: Creating theme zip...');
    const zipPath = path.join('/tmp', `wordpress-theme-${Date.now()}.zip`);
    await createZip(outputDir, zipPath);
    console.log('✓ Zip created:', zipPath);
    
    console.log('\n☁️ Step 10: Uploading to S3...');
    const downloadUrl = await uploadToS3(zipPath, process.env.S3_BUCKET || 'wordpress-themes');
    console.log('✓ Uploaded to S3:', downloadUrl);
    
    // Calculate stats
    const stats = {
      componentsConverted: phpTemplates.length,
      cssFilesProcessed: projectData.cssFiles.length,
      assetsCopied: copiedAssets.length,
      hasTailwind: projectData.hasTailwind,
      processingTime: `${((Date.now() - startTime) / 1000).toFixed(2)}s`
    };
    
    console.log('\n🎉 Conversion complete!', stats);
    
    // Cleanup
    await cleanup([tempDir, outputDir, zipPath]);
    
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      body: JSON.stringify({
        success: true,
        downloadUrl,
        stats
      })
    };
    
  } catch (error) {
    console.error('❌ Conversion failed:', error);
    
    // Cleanup on error
    if (tempDir || outputDir) {
      await cleanup([tempDir, outputDir]);
    }
    
    return {
      statusCode: 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      body: JSON.stringify({
        success: false,
        error: error.message,
        stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
      })
    };
  }
};

/**
 * Verify WordPress theme structure
 */
async function verifyTheme(themeDir) {
  const errors = [];
  const requiredFiles = [
    'style.css',
    'functions.php',
    'index.php',
    'header.php',
    'footer.php',
    'assets/css/style.css',
    'assets/js/main.js'
  ];
  
  for (const file of requiredFiles) {
    const filePath = path.join(themeDir, file);
    if (!await fs.pathExists(filePath)) {
      errors.push(`Missing required file: ${file}`);
    } else {
      const stat = await fs.stat(filePath);
      if (stat.size === 0) {
        errors.push(`Empty file: ${file}`);
      }
    }
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Cleanup temporary files
 */
async function cleanup(paths) {
  for (const p of paths) {
    if (p) {
      try {
        await fs.remove(p);
        console.log('🗑️  Cleaned up:', p);
      } catch (error) {
        console.warn('Failed to cleanup:', p, error.message);
      }
    }
  }
}
