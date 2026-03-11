/**
 * File Manager - Handle downloads, extractions, zip creation, and S3 uploads
 */

import { S3 } from 'aws-sdk';
import fs from 'fs-extra';
import path from 'path';
import https from 'https';
import http from 'http';
import extract from 'extract-zip';
import archiver from 'archiver';

const s3 = new S3();

/**
 * Download file from URL
 */
export async function downloadFile(url, destPath) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    const file = fs.createWriteStream(destPath);
    
    protocol.get(url, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download: ${response.statusCode}`));
        return;
      }
      
      response.pipe(file);
      
      file.on('finish', () => {
        file.close();
        resolve(destPath);
      });
    }).on('error', (error) => {
      fs.unlink(destPath, () => {});
      reject(error);
    });
  });
}

/**
 * Download and extract zip from URL
 */
export async function downloadAndExtract(zipUrl, destDir) {
  const zipPath = path.join(destDir, 'download.zip');
  
  console.log('Downloading from:', zipUrl);
  await downloadFile(zipUrl, zipPath);
  console.log('Download complete, extracting...');
  
  const extractDir = path.join(destDir, 'extracted');
  await fs.ensureDir(extractDir);
  await extract(zipPath, { dir: extractDir });
  
  // Find the actual project root (might be nested)
  const projectRoot = await findProjectRoot(extractDir);
  console.log('Project root found:', projectRoot);
  
  return projectRoot;
}

/**
 * Find the actual project root directory
 */
async function findProjectRoot(dir) {
  // Check if current dir has package.json
  if (await fs.pathExists(path.join(dir, 'package.json'))) {
    return dir;
  }
  
  // Check one level deep
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory()) {
      const subPath = path.join(dir, entry.name);
      if (await fs.pathExists(path.join(subPath, 'package.json'))) {
        return subPath;
      }
    }
  }
  
  return dir;
}

/**
 * Create zip file from directory
 */
export async function createZip(sourceDir, outputPath) {
  return new Promise((resolve, reject) => {
    const output = fs.createWriteStream(outputPath);
    const archive = archiver('zip', { zlib: { level: 9 } });
    
    output.on('close', () => {
      console.log(`Zip created: ${archive.pointer()} bytes`);
      resolve(outputPath);
    });
    
    archive.on('error', reject);
    archive.pipe(output);
    
    // Add all files from source directory
    archive.directory(sourceDir, false);
    archive.finalize();
  });
}

/**
 * Upload file to S3
 */
export async function uploadToS3(filePath, bucket) {
  const fileName = path.basename(filePath);
  const fileContent = await fs.readFile(filePath);
  
  const params = {
    Bucket: bucket,
    Key: `themes/${Date.now()}-${fileName}`,
    Body: fileContent,
    ContentType: 'application/zip',
    ACL: 'public-read'
  };
  
  const result = await s3.upload(params).promise();
  return result.Location;
}

/**
 * Copy directory recursively
 */
export async function copyDirectory(src, dest, filter = null) {
  await fs.ensureDir(dest);
  const entries = await fs.readdir(src, { withFileTypes: true });
  
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    
    if (entry.isDirectory()) {
      await copyDirectory(srcPath, destPath, filter);
    } else if (!filter || filter(entry.name)) {
      await fs.copy(srcPath, destPath);
    }
  }
}
