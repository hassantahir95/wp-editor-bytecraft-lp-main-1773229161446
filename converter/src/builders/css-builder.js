/**
 * CSS Builder - Build CSS with Tailwind compilation (CRITICAL STEP!)
 */

import fs from 'fs-extra';
import path from 'path';
import { execSync } from 'child_process';

/**
 * Build CSS with Tailwind compilation
 */
export async function buildCSS(projectData, sourcePath, outputPath) {
  console.log('Building CSS with Tailwind...');
  
  const assetsDir = path.join(outputPath, 'assets', 'css');
  await fs.ensureDir(assetsDir);
  
  // Step 1: Extract CSS from all source files
  console.log('Step 1: Extracting CSS...');
  const extractedCSS = await extractAllCSS(projectData, sourcePath);
  
  // Step 2: Create input.css
  console.log('Step 2: Creating input.css...');
  const inputCssPath = path.join(assetsDir, 'input.css');
  await fs.writeFile(inputCssPath, extractedCSS);
  
  // Step 3: Setup Tailwind config files
  console.log('Step 3: Setting up Tailwind config...');
  await setupTailwindConfig(outputPath, projectData);
  
  // Step 4: Create package.json for Tailwind build
  console.log('Step 4: Creating package.json...');
  await createBuildPackageJson(outputPath);
  
  // Step 5: Install dependencies
  console.log('Step 5: Installing dependencies...');
  try {
    execSync('npm install', {
      cwd: outputPath,
      stdio: 'pipe',
      timeout: 120000 // 2 minutes timeout
    });
    console.log('✓ Dependencies installed');
  } catch (error) {
    console.error('Failed to install dependencies:', error.message);
    throw new Error('npm install failed: ' + error.message);
  }
  
  // Step 6: Build CSS with Tailwind
  console.log('Step 6: Building CSS...');
  try {
    const buildOutput = execSync('npm run build:css', {
      cwd: outputPath,
      stdio: 'pipe',
      timeout: 120000
    });
    console.log('✓ CSS built successfully');
    console.log(buildOutput.toString());
  } catch (error) {
    console.error('Failed to build CSS:', error.message);
    
    // Fallback: Create a basic style.css
    console.log('Creating fallback CSS...');
    await createFallbackCSS(assetsDir, extractedCSS);
  }
  
  // Step 7: Verify output
  const styleCssPath = path.join(assetsDir, 'style.css');
  if (!await fs.pathExists(styleCssPath)) {
    throw new Error('style.css was not created');
  }
  
  const stat = await fs.stat(styleCssPath);
  console.log(`✓ style.css created: ${stat.size} bytes`);
  
  return {
    inputCss: inputCssPath,
    outputCss: styleCssPath,
    size: stat.size
  };
}

/**
 * Extract all CSS from source files
 */
async function extractAllCSS(projectData, sourcePath) {
  const cssBlocks = [];
  
  // Add Tailwind directives
  cssBlocks.push('/* Tailwind CSS */');
  cssBlocks.push('@tailwind base;');
  cssBlocks.push('@tailwind components;');
  cssBlocks.push('@tailwind utilities;');
  cssBlocks.push('');
  
  // Extract CSS from all .css files
  for (const cssFile of projectData.cssFiles) {
    try {
      const content = await fs.readFile(cssFile.path, 'utf-8');
      
      // Extract :root variables
      const rootMatch = content.match(/:root\s*\{([^}]+)\}/s);
      if (rootMatch) {
        cssBlocks.push('/* CSS Variables */');
        cssBlocks.push(`:root {${rootMatch[1]}}`);
        cssBlocks.push('');
      }
      
      // Extract @layer base
      const baseLayerRegex = /@layer\s+base\s*\{([^}]+(?:\{[^}]*\}[^}]*)*)\}/gs;
      let layerMatch;
      while ((layerMatch = baseLayerRegex.exec(content)) !== null) {
        cssBlocks.push('/* Base Layer */');
        cssBlocks.push('@layer base {');
        cssBlocks.push(layerMatch[1].trim());
        cssBlocks.push('}');
        cssBlocks.push('');
      }
      
      // Extract @layer components
      const componentLayerRegex = /@layer\s+components\s*\{([^}]+(?:\{[^}]*\}[^}]*)*)\}/gs;
      while ((layerMatch = componentLayerRegex.exec(content)) !== null) {
        cssBlocks.push('/* Components Layer */');
        cssBlocks.push('@layer components {');
        cssBlocks.push(layerMatch[1].trim());
        cssBlocks.push('}');
        cssBlocks.push('');
      }
      
      // Extract @layer utilities
      const utilityLayerRegex = /@layer\s+utilities\s*\{([^}]+(?:\{[^}]*\}[^}]*)*)\}/gs;
      while ((layerMatch = utilityLayerRegex.exec(content)) !== null) {
        cssBlocks.push('/* Utilities Layer */');
        cssBlocks.push('@layer utilities {');
        cssBlocks.push(layerMatch[1].trim());
        cssBlocks.push('}');
        cssBlocks.push('');
      }
      
      // Extract @keyframes
      const keyframesRegex = /@keyframes\s+([a-zA-Z0-9-]+)\s*\{([^}]+(?:\{[^}]*\}[^}]*)*)\}/gs;
      let keyframeMatch;
      while ((keyframeMatch = keyframesRegex.exec(content)) !== null) {
        cssBlocks.push('/* Animation */');
        cssBlocks.push(`@keyframes ${keyframeMatch[1]} {`);
        cssBlocks.push(keyframeMatch[2].trim());
        cssBlocks.push('}');
        cssBlocks.push('');
      }
      
      // Extract custom CSS (not in @tailwind, @layer, or @keyframes)
      const customCSS = content
        .replace(/@tailwind[^;]+;/g, '')
        .replace(/@layer\s+\w+\s*\{[^}]+(?:\{[^}]*\}[^}]*)*\}/gs, '')
        .replace(/@keyframes\s+[a-zA-Z0-9-]+\s*\{[^}]+(?:\{[^}]*\}[^}]*)*\}/gs, '')
        .replace(/:root\s*\{[^}]+\}/gs, '')
        .trim();
      
      if (customCSS) {
        cssBlocks.push('/* Custom CSS */');
        cssBlocks.push(customCSS);
        cssBlocks.push('');
      }
    } catch (error) {
      console.error(`Error reading CSS file ${cssFile.path}:`, error.message);
    }
  }
  
  // Add common WordPress CSS
  cssBlocks.push('/* WordPress Utilities */');
  cssBlocks.push('.visible { opacity: 1; transform: translateY(0); }');
  cssBlocks.push('.animate-fade-in { opacity: 0; transition: opacity 0.6s; }');
  cssBlocks.push('.animate-fade-in.visible { opacity: 1; }');
  cssBlocks.push('.animate-slide-in { opacity: 0; transform: translateY(20px); transition: all 0.6s; }');
  cssBlocks.push('.animate-slide-in.visible { opacity: 1; transform: translateY(0); }');
  cssBlocks.push('.scrolled { box-shadow: 0 2px 10px rgba(0,0,0,0.1); }');
  cssBlocks.push('');
  
  return cssBlocks.join('\n');
}

/**
 * Setup Tailwind configuration
 */
async function setupTailwindConfig(outputPath, projectData) {
  // Read existing tailwind.config if available
  const sourceTailwindConfig = path.join(projectData.projectPath, 'tailwind.config.js');
  let configContent;
  
  if (await fs.pathExists(sourceTailwindConfig)) {
    configContent = await fs.readFile(sourceTailwindConfig, 'utf-8');
  } else {
    // Create default config
    configContent = `/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./*.php",
    "./template-parts/**/*.php",
    "./assets/js/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(var(--primary))',
        secondary: 'hsl(var(--secondary))',
        accent: 'hsl(var(--accent))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-in': 'slideIn 0.6s ease-out',
        'scale-in': 'scaleIn 0.6s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
};`;
  }
  
  await fs.writeFile(path.join(outputPath, 'tailwind.config.js'), configContent);
  
  // Create PostCSS config
  const postcssConfig = `export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};`;
  
  await fs.writeFile(path.join(outputPath, 'postcss.config.js'), postcssConfig);
}

/**
 * Create package.json for building
 */
async function createBuildPackageJson(outputPath) {
  const packageJson = {
    name: 'wordpress-theme-build',
    version: '1.0.0',
    type: 'module',
    scripts: {
      'build:css': 'tailwindcss -i ./assets/css/input.css -o ./assets/css/style.css --minify'
    },
    dependencies: {
      'tailwindcss': '^3.4.17',
      'autoprefixer': '^10.4.21',
      'postcss': '^8.4.35'
    }
  };
  
  await fs.writeJson(path.join(outputPath, 'package.json'), packageJson, { spaces: 2 });
}

/**
 * Create fallback CSS if build fails
 */
async function createFallbackCSS(assetsDir, inputCSS) {
  // Create a basic CSS file with the extracted CSS
  // Remove Tailwind directives since we can't build them
  const fallbackCSS = inputCSS
    .replace(/@tailwind[^;]+;/g, '/* Tailwind directives removed - build failed */')
    .replace(/@layer\s+(\w+)\s*\{/g, '/* @layer $1 */ ')
    .replace(/\}\s*\/\*\s*end layer\s*\*\//gi, '');
  
  await fs.writeFile(path.join(assetsDir, 'style.css'), fallbackCSS);
  console.log('✓ Fallback CSS created');
}
