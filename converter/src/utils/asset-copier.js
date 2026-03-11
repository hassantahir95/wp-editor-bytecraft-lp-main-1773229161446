/**
 * Asset Copier - Copy and organize assets
 */

import fs from 'fs-extra';
import path from 'path';

/**
 * Copy all assets to WordPress theme
 */
export async function copyAssets(projectData, sourcePath, outputPath) {
  console.log('Copying assets...');
  
  const assetsDir = path.join(outputPath, 'assets', 'images');
  await fs.ensureDir(assetsDir);
  
  const copiedAssets = [];
  
  for (const asset of projectData.assets) {
    try {
      // Determine relative path within assets
      let relativePath = asset.relativePath;
      
      // Clean up path
      relativePath = relativePath.replace(/^(src\/)?assets\//, '');
      relativePath = relativePath.replace(/^public\//, '');
      
      const destPath = path.join(assetsDir, relativePath);
      
      // Ensure destination directory exists
      await fs.ensureDir(path.dirname(destPath));
      
      // Copy file
      await fs.copy(asset.path, destPath);
      
      copiedAssets.push({
        source: asset.path,
        dest: destPath,
        relativePath
      });
      
      console.log(`✓ Copied: ${relativePath}`);
    } catch (error) {
      console.error(`Failed to copy ${asset.name}:`, error.message);
    }
  }
  
  return copiedAssets;
}

/**
 * Update asset paths in PHP files
 */
export async function updateAssetPaths(outputPath) {
  const phpFiles = await findPhpFiles(outputPath);
  
  for (const phpFile of phpFiles) {
    let content = await fs.readFile(phpFile, 'utf-8');
    let modified = false;
    
    // Update image paths
    const patterns = [
      [/src=["']\.\.\/assets\/images\/(.+?)["']/g, 'src="<?php echo esc_url($theme_uri . \'/assets/images/$1\'); ?>"'],
      [/src=["']\.\/assets\/images\/(.+?)["']/g, 'src="<?php echo esc_url($theme_uri . \'/assets/images/$1\'); ?>"'],
      [/src=["']@\/assets\/images\/(.+?)["']/g, 'src="<?php echo esc_url($theme_uri . \'/assets/images/$1\'); ?>"'],
      [/src=["']\/assets\/images\/(.+?)["']/g, 'src="<?php echo esc_url($theme_uri . \'/assets/images/$1\'); ?>"'],
    ];
    
    for (const [pattern, replacement] of patterns) {
      if (pattern.test(content)) {
        content = content.replace(pattern, replacement);
        modified = true;
      }
    }
    
    if (modified) {
      await fs.writeFile(phpFile, content);
      console.log(`✓ Updated paths in: ${path.basename(phpFile)}`);
    }
  }
}

/**
 * Find all PHP files in directory
 */
async function findPhpFiles(dir) {
  const phpFiles = [];
  
  async function scan(currentDir) {
    const entries = await fs.readdir(currentDir, { withFileTypes: true });
    
    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry.name);
      
      if (entry.isDirectory() && !entry.name.startsWith('.') && entry.name !== 'node_modules') {
        await scan(fullPath);
      } else if (entry.isFile() && entry.name.endsWith('.php')) {
        phpFiles.push(fullPath);
      }
    }
  }
  
  await scan(dir);
  return phpFiles;
}
