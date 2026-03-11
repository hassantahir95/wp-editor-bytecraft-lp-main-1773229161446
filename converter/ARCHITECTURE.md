# Architecture Documentation

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER WORKFLOW                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  1. User uploads React project (zip)                           │
│                    ↓                                            │
│  2. Upload to S3 → Get zipUrl                                  │
│                    ↓                                            │
│  3. Call Lambda with zipUrl                                    │
│                    ↓                                            │
│  4. Lambda converts → Returns downloadUrl                      │
│                    ↓                                            │
│  5. User downloads WordPress theme                             │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## Lambda Function Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                    AWS LAMBDA FUNCTION                           │
│                  (react-to-wordpress-converter)                  │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌────────────────────────────────────────────────────────┐    │
│  │                   index.js (Handler)                    │    │
│  │  • Orchestrates entire conversion process              │    │
│  │  • Error handling & cleanup                            │    │
│  │  • Returns result to user                              │    │
│  └────────────────────────────────────────────────────────┘    │
│                           ↓                                      │
│  ┌────────────────────────────────────────────────────────┐    │
│  │              1. Download & Extract                     │    │
│  │  utils/file-manager.js                                 │    │
│  │  • Download zip from S3                                │    │
│  │  • Extract to /tmp                                     │    │
│  │  • Find project root                                   │    │
│  └────────────────────────────────────────────────────────┘    │
│                           ↓                                      │
│  ┌────────────────────────────────────────────────────────┐    │
│  │              2. Analyze Project                        │    │
│  │  analyzers/project-analyzer.js                         │    │
│  │  • Read package.json                                   │    │
│  │  • Find components (.tsx, .jsx)                        │    │
│  │  • Find CSS files                                      │    │
│  │  • Find assets (images, fonts)                         │    │
│  │  • Detect Tailwind                                     │    │
│  └────────────────────────────────────────────────────────┘    │
│                           ↓                                      │
│  ┌────────────────────────────────────────────────────────┐    │
│  │              3. Convert Components                     │    │
│  │  converters/component-converter.js                     │    │
│  │  • React JSX → PHP/HTML                                │    │
│  │  • className → class                                   │    │
│  │  • Props → PHP variables                               │    │
│  │  • Image imports → WordPress paths                     │    │
│  │  • Create template-parts/sections/*.php                │    │
│  └────────────────────────────────────────────────────────┘    │
│                           ↓                                      │
│  ┌────────────────────────────────────────────────────────┐    │
│  │              4. Extract JavaScript                     │    │
│  │  converters/javascript-extractor.js                    │    │
│  │  • useState → variables                                │    │
│  │  • useEffect → event listeners                         │    │
│  │  • useRef → querySelector                              │    │
│  │  • Event handlers → addEventListener                   │    │
│  │  • Create assets/js/main.js                            │    │
│  └────────────────────────────────────────────────────────┘    │
│                           ↓                                      │
│  ┌────────────────────────────────────────────────────────┐    │
│  │         5. Build CSS (CRITICAL!) ⚡                    │    │
│  │  builders/css-builder.js                               │    │
│  │  • Extract all CSS from source files                   │    │
│  │  • Extract :root variables                             │    │
│  │  • Extract @layer components                           │    │
│  │  • Extract @keyframes                                  │    │
│  │  • Create input.css                                    │    │
│  │  • Create tailwind.config.js                           │    │
│  │  • Create package.json with build script               │    │
│  │  • RUN: npm install (tailwindcss, postcss, etc.)      │    │
│  │  • RUN: npm run build:css                             │    │
│  │  • GENERATE: assets/css/style.css (COMPILED!)         │    │
│  └────────────────────────────────────────────────────────┘    │
│                           ↓                                      │
│  ┌────────────────────────────────────────────────────────┐    │
│  │              6. Copy Assets                            │    │
│  │  utils/asset-copier.js                                 │    │
│  │  • Copy all images to assets/images/                   │    │
│  │  • Maintain folder structure                           │    │
│  │  • Update paths in PHP files                           │    │
│  │  • Copy fonts if any                                   │    │
│  └────────────────────────────────────────────────────────┘    │
│                           ↓                                      │
│  ┌────────────────────────────────────────────────────────┐    │
│  │              7. Generate WordPress Theme               │    │
│  │  generators/theme-generator.js                         │    │
│  │  • Create style.css (theme header)                     │    │
│  │  • Create functions.php (enqueues, hooks)              │    │
│  │  • Create header.php (if not from component)           │    │
│  │  • Create footer.php (if not from component)           │    │
│  │  • Create index.php (main template)                    │    │
│  │  • Include all sections                                │    │
│  └────────────────────────────────────────────────────────┘    │
│                           ↓                                      │
│  ┌────────────────────────────────────────────────────────┐    │
│  │              8. Verify & Package                       │    │
│  │  • Verify all required files exist                     │    │
│  │  • Check file sizes (not empty)                        │    │
│  │  • Create wordpress-theme.zip                          │    │
│  │  • Upload to S3                                        │    │
│  │  • Return download URL                                 │    │
│  │  • Cleanup temp files                                  │    │
│  └────────────────────────────────────────────────────────┘    │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

## Module Structure

```
converter/
├── index.js                           # Lambda handler (orchestrator)
│   └── Imports all modules, coordinates flow
│
├── src/
│   ├── analyzers/
│   │   └── project-analyzer.js        # Project structure analysis
│   │       ├── analyzeProject()       → Main entry point
│   │       ├── findComponents()       → Locate .tsx, .jsx files
│   │       ├── findFilesByExtension() → Generic file finder
│   │       └── findAssets()           → Find images, fonts
│   │
│   ├── converters/
│   │   ├── component-converter.js     # React → PHP conversion
│   │   │   ├── convertComponents()    → Process all components
│   │   │   ├── convertReactToPhp()    → Main conversion logic
│   │   │   ├── convertJsxExpressions()→ {var} → <?php echo $var; ?>
│   │   │   └── convertImagePaths()    → Update asset paths
│   │   │
│   │   └── javascript-extractor.js    # JavaScript extraction
│   │       ├── extractJavaScript()    → Main entry point
│   │       └── extractComponentJS()   → Extract hooks, handlers
│   │
│   ├── builders/
│   │   └── css-builder.js             # CSS build process
│   │       ├── buildCSS()             → Main build function
│   │       ├── extractAllCSS()        → Gather CSS from files
│   │       ├── setupTailwindConfig()  → Create config files
│   │       ├── createBuildPackageJson()→ Build dependencies
│   │       └── createFallbackCSS()    → Fallback if build fails
│   │
│   ├── generators/
│   │   └── theme-generator.js         # WordPress theme files
│   │       ├── generateWordPressTheme()→ Main generator
│   │       ├── createStyleCSS()       → Theme header
│   │       ├── createFunctionsPhp()   → Theme functions
│   │       ├── createHeaderPhp()      → Header template
│   │       ├── createFooterPhp()      → Footer template
│   │       └── createIndexPhp()       → Main template
│   │
│   └── utils/
│       ├── file-manager.js            # File operations
│       │   ├── downloadAndExtract()   → Download from S3
│       │   ├── createZip()            → Package theme
│       │   └── uploadToS3()           → Upload result
│       │
│       └── asset-copier.js            # Asset management
│           ├── copyAssets()           → Copy all assets
│           └── updateAssetPaths()     → Fix paths in PHP
│
├── package.json                       # Lambda dependencies
├── README.md                          # Main documentation
├── DEPLOYMENT.md                      # Deployment guide
├── EXAMPLES.md                        # Usage examples
├── ARCHITECTURE.md                    # This file
└── test-local.js                      # Local testing
```

## Data Flow

### Input

```javascript
{
  zipUrl: "https://s3.amazonaws.com/bucket/react-project.zip"
}
```

### Processing Stages

#### Stage 1: Project Analysis

```javascript
{
  projectPath: "/tmp/react-123456/extracted",
  packageJson: { name: "...", dependencies: {...} },
  hasTailwind: true,
  components: [
    {
      name: "HeroSection",
      path: "/tmp/.../HeroSection.tsx",
      content: "import ...",
      type: "section",
      isSection: true,
      isLayout: false
    },
    // ... more components
  ],
  cssFiles: [
    {
      name: "App.css",
      path: "/tmp/.../App.css",
      extension: ".css"
    }
  ],
  assets: [
    {
      name: "hero.jpg",
      path: "/tmp/.../hero.jpg",
      sourceDir: "/tmp/.../src/assets"
    }
  ]
}
```

#### Stage 2: Converted Components

```javascript
[
  {
    originalName: "HeroSection",
    outputPath: "/tmp/wordpress-123456/template-parts/sections/hero-section.php",
    type: "section"
  },
  // ... more converted components
]
```

#### Stage 3: CSS Build Result

```javascript
{
  inputCss: "/tmp/wordpress-123456/assets/css/input.css",
  outputCss: "/tmp/wordpress-123456/assets/css/style.css",
  size: 245678  // bytes
}
```

### Output

```javascript
{
  statusCode: 200,
  body: {
    success: true,
    downloadUrl: "https://s3.amazonaws.com/bucket/wordpress-theme-123456.zip",
    stats: {
      componentsConverted: 15,
      cssFilesProcessed: 3,
      assetsCopied: 24,
      hasTailwind: true,
      processingTime: "45.32s"
    }
  }
}
```

## File Transformations

### Component Transformation

```
React Component (.tsx)
        ↓
┌───────────────────┐
│ Remove imports    │
│ Remove exports    │
│ Extract function  │
└───────────────────┘
        ↓
┌───────────────────┐
│ JSX → HTML        │
│ className → class │
│ {var} → <?php ?>  │
└───────────────────┘
        ↓
┌───────────────────┐
│ Update paths      │
│ Add PHP header    │
│ Add WordPress vars│
└───────────────────┘
        ↓
WordPress Template (.php)
```

### CSS Transformation

```
Multiple CSS files
        ↓
┌───────────────────┐
│ Extract variables │
│ Extract @layer    │
│ Extract @keyframes│
└───────────────────┘
        ↓
┌───────────────────┐
│ Combine all CSS   │
│ Create input.css  │
└───────────────────┘
        ↓
┌───────────────────┐
│ npm install       │ ← Installs Tailwind
│ npm run build:css │ ← Compiles CSS
└───────────────────┘
        ↓
Compiled style.css (Production Ready!)
```

### JavaScript Transformation

```
React Hooks & Handlers
        ↓
┌───────────────────┐
│ useState → var    │
│ useEffect → DOM   │
│ useRef → querySelector│
└───────────────────┘
        ↓
┌───────────────────┐
│ Extract handlers  │
│ Convert to vanilla│
│ Add event listeners│
└───────────────────┘
        ↓
┌───────────────────┐
│ Add utilities     │
│ - Smooth scroll   │
│ - Intersection Obs│
│ - Mobile menu     │
└───────────────────┘
        ↓
main.js (WordPress Ready!)
```

## Critical Components

### 1. CSS Builder (Most Important!)

This is the **critical step** that makes the theme actually work with styling:

```javascript
// builders/css-builder.js
export async function buildCSS(projectData, sourcePath, outputPath) {
  // 1. Extract all CSS
  const extractedCSS = await extractAllCSS(projectData, sourcePath);
  
  // 2. Create input.css
  await fs.writeFile('assets/css/input.css', extractedCSS);
  
  // 3. Setup Tailwind config
  await setupTailwindConfig(outputPath, projectData);
  
  // 4. Create package.json
  await createBuildPackageJson(outputPath);
  
  // 5. Install dependencies
  execSync('npm install', { cwd: outputPath });
  
  // 6. Build CSS ⚡
  execSync('npm run build:css', { cwd: outputPath });
  
  // 7. Verify output
  return { outputCss: 'assets/css/style.css', size: ... };
}
```

### 2. Component Converter

Converts React JSX to WordPress PHP:

```javascript
// converters/component-converter.js
export async function convertComponents(projectData, sourcePath, outputPath) {
  for (const component of projectData.components) {
    const phpCode = convertReactToPhp(component.content, component.name);
    const outputFile = getOutputPath(component);
    await fs.writeFile(outputFile, phpCode);
  }
}
```

### 3. Theme Generator

Creates WordPress theme structure:

```javascript
// generators/theme-generator.js
export async function generateWordPressTheme(projectData, phpTemplates, outputPath) {
  await createStyleCSS(projectData, outputPath);      // Theme header
  await createFunctionsPhp(projectData, outputPath);  // Enqueues
  await createHeaderPhp(projectData, phpTemplates, outputPath);
  await createFooterPhp(projectData, phpTemplates, outputPath);
  await createIndexPhp(projectData, phpTemplates, outputPath);
}
```

## Error Handling Strategy

```
┌─────────────────────────────────────┐
│         Try/Catch at Each Stage     │
├─────────────────────────────────────┤
│                                     │
│  Stage 1: Download                  │
│  ├─ Catch: Network errors           │
│  └─ Retry: 3 times                  │
│                                     │
│  Stage 2: Analysis                  │
│  ├─ Catch: Invalid structure        │
│  └─ Fallback: Default config        │
│                                     │
│  Stage 3: Conversion                │
│  ├─ Catch: Parse errors             │
│  └─ Continue: Process other files   │
│                                     │
│  Stage 4: CSS Build                 │
│  ├─ Catch: Build failures           │
│  └─ Fallback: Create basic CSS      │
│                                     │
│  Stage 5: Verification              │
│  ├─ Catch: Missing files            │
│  └─ Error: Return detailed message  │
│                                     │
│  Cleanup: Always                    │
│  └─ Delete temp files               │
│                                     │
└─────────────────────────────────────┘
```

## Performance Considerations

### Memory Management

- **Streaming**: Use streams for large files
- **Cleanup**: Delete temp files immediately after use
- **Limits**: Set reasonable file size limits

### Processing Speed

- **Parallel**: Process independent files concurrently
- **Caching**: Reuse parsed ASTs
- **Optimization**: Minify output files

### Lambda Optimization

```
Configuration:
├─ Memory: 1024 MB (recommended)
├─ Timeout: 300s (5 minutes)
├─ Ephemeral Storage: 512 MB (default)
└─ Runtime: Node.js 18.x
```

## Security

### Input Validation

```javascript
// Validate zipUrl
if (!zipUrl.startsWith('https://s3.amazonaws.com/')) {
  throw new Error('Invalid zip URL');
}

// Validate file sizes
if (fileSize > MAX_FILE_SIZE) {
  throw new Error('File too large');
}
```

### Output Sanitization

```php
<?php echo esc_url($url); ?>
<?php echo esc_html($text); ?>
<?php echo wp_kses_post($html); ?>
```

## Monitoring & Logging

### CloudWatch Logs

```javascript
console.log('🚀 Starting conversion...');
console.log('📥 Step 1: Downloading...');
console.log('✓ Project extracted');
console.error('❌ Conversion failed:', error);
```

### Metrics

- Conversion duration
- Success/failure rate
- File sizes
- Error types

---

**Version**: 1.0.0  
**Last Updated**: 2026-03-11
