/**
 * Local Test Script for React to WordPress Converter
 */

import { handler } from './index.js';
import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import archiver from 'archiver';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Create a test React project zip
 */
async function createTestProject() {
  console.log('📦 Creating test React project...');
  
  const testDir = path.join(__dirname, 'test-project');
  await fs.ensureDir(testDir);
  
  // Create package.json
  await fs.writeJson(path.join(testDir, 'package.json'), {
    name: 'test-react-app',
    version: '1.0.0',
    description: 'Test React app for conversion',
    dependencies: {
      react: '^18.0.0',
      'react-dom': '^18.0.0'
    },
    devDependencies: {
      tailwindcss: '^3.4.17',
      autoprefixer: '^10.4.21',
      postcss: '^8.4.35'
    }
  });
  
  // Create src directory structure
  const srcDir = path.join(testDir, 'src');
  await fs.ensureDir(path.join(srcDir, 'components', 'sections'));
  await fs.ensureDir(path.join(srcDir, 'assets', 'images'));
  
  // Create App.css
  await fs.writeFile(path.join(srcDir, 'App.css'), `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --primary: 342 32% 55%;
    --secondary: 220 14% 96%;
    --accent: 220 14% 96%;
  }
}

@layer components {
  .btn {
    @apply px-4 py-2 rounded-lg font-medium transition-colors;
  }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
`);
  
  // Create test component
  await fs.writeFile(path.join(srcDir, 'components', 'sections', 'HeroSection.tsx'), `import { useState } from 'react';

export const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  
  return (
    <section className="hero h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600">
      <div className="container mx-auto px-4 text-center text-white">
        <h1 className="text-5xl font-bold mb-4">Welcome to Our Site</h1>
        <p className="text-xl mb-8">This is a test React component</p>
        <button className="btn bg-white text-blue-600 hover:bg-gray-100">
          Get Started
        </button>
      </div>
    </section>
  );
};
`);
  
  // Create another section
  await fs.writeFile(path.join(srcDir, 'components', 'sections', 'FeaturesSection.tsx'), `export const FeaturesSection = () => {
  const features = [
    { title: 'Fast', description: 'Lightning fast performance' },
    { title: 'Modern', description: 'Built with latest tech' },
    { title: 'Responsive', description: 'Works on all devices' }
  ];
  
  return (
    <section className="features py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="feature-card p-6 bg-white rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
`);
  
  // Create test image
  await fs.writeFile(path.join(srcDir, 'assets', 'images', 'test.svg'), 
    '<svg width="100" height="100"><circle cx="50" cy="50" r="40" fill="blue"/></svg>');
  
  // Create tailwind.config.js
  await fs.writeFile(path.join(testDir, 'tailwind.config.js'), `export default {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {},
  },
  plugins: [],
};
`);
  
  // Create zip
  const zipPath = path.join(__dirname, 'test-project.zip');
  await createZip(testDir, zipPath);
  
  console.log('✓ Test project created:', zipPath);
  return zipPath;
}

/**
 * Create zip file
 */
async function createZip(sourceDir, outputPath) {
  return new Promise((resolve, reject) => {
    const output = fs.createWriteStream(outputPath);
    const archive = archiver('zip', { zlib: { level: 9 } });
    
    output.on('close', () => resolve(outputPath));
    archive.on('error', reject);
    
    archive.pipe(output);
    archive.directory(sourceDir, false);
    archive.finalize();
  });
}

/**
 * Run test
 */
async function runTest() {
  try {
    console.log('🧪 Starting local test...\n');
    
    // Create test project
    const zipPath = await createTestProject();
    
    // Simulate Lambda event
    const event = {
      zipUrl: `file://${zipPath}` // Use file:// for local testing
    };
    
    console.log('\n🚀 Running conversion...\n');
    
    // Note: This will fail because we're not in Lambda and don't have S3
    // But it will test the conversion logic
    const result = await handler(event);
    
    console.log('\n✅ Test completed successfully!');
    console.log('Result:', JSON.stringify(result, null, 2));
    
  } catch (error) {
    console.error('\n❌ Test failed:', error.message);
    console.error(error.stack);
    process.exit(1);
  }
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  runTest();
}
