/**
 * Project Analyzer - Analyze React project structure
 */

import fs from 'fs-extra';
import path from 'path';

/**
 * Analyze React project and gather all necessary information
 */
export async function analyzeProject(projectPath) {
  console.log('Analyzing project at:', projectPath);
  
  const analysis = {
    projectPath,
    packageJson: null,
    hasTailwind: false,
    components: [],
    cssFiles: [],
    jsFiles: [],
    assets: [],
    routes: [],
    srcPath: null
  };
  
  // Read package.json
  const packageJsonPath = path.join(projectPath, 'package.json');
  if (await fs.pathExists(packageJsonPath)) {
    analysis.packageJson = await fs.readJson(packageJsonPath);
    
    // Detect Tailwind
    const deps = {
      ...analysis.packageJson.dependencies,
      ...analysis.packageJson.devDependencies
    };
    analysis.hasTailwind = 'tailwindcss' in deps;
    console.log('Tailwind detected:', analysis.hasTailwind);
  }
  
  // Find src directory
  analysis.srcPath = path.join(projectPath, 'src');
  if (!await fs.pathExists(analysis.srcPath)) {
    analysis.srcPath = projectPath;
  }
  
  // Find all components
  analysis.components = await findComponents(analysis.srcPath);
  console.log(`Found ${analysis.components.length} components`);
  
  // Find all CSS files
  analysis.cssFiles = await findFilesByExtension(analysis.srcPath, ['.css', '.scss', '.sass']);
  console.log(`Found ${analysis.cssFiles.length} CSS files`);
  
  // Find all JS/TS files
  analysis.jsFiles = await findFilesByExtension(analysis.srcPath, ['.js', '.jsx', '.ts', '.tsx']);
  console.log(`Found ${analysis.jsFiles.length} JS/TS files`);
  
  // Find all assets
  analysis.assets = await findAssets(projectPath);
  console.log(`Found ${analysis.assets.length} assets`);
  
  return analysis;
}

/**
 * Find all React components
 */
async function findComponents(srcPath) {
  const components = [];
  
  async function scan(dir, relativePath = '') {
    if (!await fs.pathExists(dir)) return;
    
    const entries = await fs.readdir(dir, { withFileTypes: true });
    
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      const relPath = path.join(relativePath, entry.name);
      
      if (entry.isDirectory() && !entry.name.startsWith('.') && entry.name !== 'node_modules') {
        await scan(fullPath, relPath);
      } else if (entry.isFile() && /\.(tsx|jsx)$/.test(entry.name)) {
        const content = await fs.readFile(fullPath, 'utf-8');
        
        // Detect component type
        const isSection = relPath.includes('section') || /Section\.(tsx|jsx)/.test(entry.name);
        const isLayout = ['Header', 'Footer', 'Layout', 'Nav'].some(name => 
          entry.name.includes(name)
        );
        
        components.push({
          name: entry.name.replace(/\.(tsx|jsx)$/, ''),
          path: fullPath,
          relativePath: relPath,
          content,
          isSection,
          isLayout,
          type: isLayout ? 'layout' : isSection ? 'section' : 'component'
        });
      }
    }
  }
  
  await scan(srcPath);
  
  // Sort: layouts first, then sections, then components
  components.sort((a, b) => {
    const order = { layout: 0, section: 1, component: 2 };
    return order[a.type] - order[b.type];
  });
  
  return components;
}

/**
 * Find files by extensions
 */
async function findFilesByExtension(dir, extensions) {
  const files = [];
  
  async function scan(currentDir, relativePath = '') {
    if (!await fs.pathExists(currentDir)) return;
    
    const entries = await fs.readdir(currentDir, { withFileTypes: true });
    
    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry.name);
      const relPath = path.join(relativePath, entry.name);
      
      if (entry.isDirectory() && !entry.name.startsWith('.') && entry.name !== 'node_modules') {
        await scan(fullPath, relPath);
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name).toLowerCase();
        if (extensions.includes(ext)) {
          files.push({
            name: entry.name,
            path: fullPath,
            relativePath: relPath,
            extension: ext
          });
        }
      }
    }
  }
  
  await scan(dir);
  return files;
}

/**
 * Find all assets (images, fonts, etc.)
 */
async function findAssets(projectPath) {
  const assets = [];
  const assetExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.svg', '.webp', '.ico', '.woff', '.woff2', '.ttf', '.eot'];
  
  // Check common asset directories
  const assetDirs = [
    path.join(projectPath, 'src', 'assets'),
    path.join(projectPath, 'public'),
    path.join(projectPath, 'assets')
  ];
  
  for (const dir of assetDirs) {
    if (await fs.pathExists(dir)) {
      const found = await findFilesByExtension(dir, assetExtensions);
      assets.push(...found.map(f => ({
        ...f,
        sourceDir: dir
      })));
    }
  }
  
  return assets;
}
