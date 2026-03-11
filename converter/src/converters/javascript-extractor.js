/**
 * JavaScript Extractor - Extract and convert React JavaScript to vanilla JS
 */

import fs from 'fs-extra';
import path from 'path';

/**
 * Extract JavaScript from React components and convert to vanilla JS
 */
export async function extractJavaScript(projectData, sourcePath) {
  console.log('Extracting JavaScript from components...');
  
  const jsCode = [];
  
  // Add header comment
  jsCode.push('/**');
  jsCode.push(' * Main JavaScript for WordPress Theme');
  jsCode.push(' * Converted from React');
  jsCode.push(' */');
  jsCode.push('');
  jsCode.push('(function() {');
  jsCode.push('  "use strict";');
  jsCode.push('');
  
  // Extract from each component
  const extractedFunctions = [];
  
  for (const component of projectData.components) {
    const extracted = extractComponentJavaScript(component.content, component.name);
    if (extracted) {
      extractedFunctions.push(extracted);
    }
  }
  
  // Add extracted functions
  if (extractedFunctions.length > 0) {
    jsCode.push('  // Component functionality');
    jsCode.push(...extractedFunctions);
    jsCode.push('');
  }
  
  // Add common WordPress JavaScript utilities
  jsCode.push('  // Smooth scroll for anchor links');
  jsCode.push('  document.querySelectorAll(\'a[href^="#"]\').forEach(anchor => {');
  jsCode.push('    anchor.addEventListener("click", function(e) {');
  jsCode.push('      const href = this.getAttribute("href");');
  jsCode.push('      if (href === "#") return;');
  jsCode.push('      ');
  jsCode.push('      e.preventDefault();');
  jsCode.push('      const target = document.querySelector(href);');
  jsCode.push('      if (target) {');
  jsCode.push('        target.scrollIntoView({ behavior: "smooth" });');
  jsCode.push('      }');
  jsCode.push('    });');
  jsCode.push('  });');
  jsCode.push('');
  
  // Add Intersection Observer for animations
  jsCode.push('  // Intersection Observer for scroll animations');
  jsCode.push('  const observerOptions = {');
  jsCode.push('    threshold: 0.1,');
  jsCode.push('    rootMargin: "0px 0px -50px 0px"');
  jsCode.push('  };');
  jsCode.push('');
  jsCode.push('  const observer = new IntersectionObserver((entries) => {');
  jsCode.push('    entries.forEach(entry => {');
  jsCode.push('      if (entry.isIntersecting) {');
  jsCode.push('        entry.target.classList.add("visible");');
  jsCode.push('        observer.unobserve(entry.target);');
  jsCode.push('      }');
  jsCode.push('    });');
  jsCode.push('  }, observerOptions);');
  jsCode.push('');
  jsCode.push('  // Observe elements with animation classes');
  jsCode.push('  document.querySelectorAll(".animate-fade-in, .animate-slide-in, .animate-scale-in").forEach(el => {');
  jsCode.push('    observer.observe(el);');
  jsCode.push('  });');
  jsCode.push('');
  
  // Add mobile menu toggle
  jsCode.push('  // Mobile menu toggle');
  jsCode.push('  const menuToggle = document.querySelector(".menu-toggle");');
  jsCode.push('  const mobileMenu = document.querySelector(".mobile-menu");');
  jsCode.push('  ');
  jsCode.push('  if (menuToggle && mobileMenu) {');
  jsCode.push('    menuToggle.addEventListener("click", () => {');
  jsCode.push('      mobileMenu.classList.toggle("active");');
  jsCode.push('      menuToggle.classList.toggle("active");');
  jsCode.push('    });');
  jsCode.push('  }');
  jsCode.push('');
  
  // Add scroll header
  jsCode.push('  // Scroll header');
  jsCode.push('  let lastScroll = 0;');
  jsCode.push('  const header = document.querySelector("header");');
  jsCode.push('  ');
  jsCode.push('  window.addEventListener("scroll", () => {');
  jsCode.push('    const currentScroll = window.pageYOffset;');
  jsCode.push('    ');
  jsCode.push('    if (currentScroll > 100) {');
  jsCode.push('      header?.classList.add("scrolled");');
  jsCode.push('    } else {');
  jsCode.push('      header?.classList.remove("scrolled");');
  jsCode.push('    }');
  jsCode.push('    ');
  jsCode.push('    lastScroll = currentScroll;');
  jsCode.push('  });');
  jsCode.push('');
  
  jsCode.push('})();');
  
  return jsCode.join('\n');
}

/**
 * Extract JavaScript from a single component
 */
function extractComponentJavaScript(componentCode, componentName) {
  const jsLines = [];
  
  // Extract useState
  const stateMatches = componentCode.matchAll(/const\s+\[([^,]+),\s*set[^\]]+\]\s*=\s*useState\(([^)]+)\)/g);
  for (const match of stateMatches) {
    const varName = match[1].trim();
    const initialValue = match[2].trim();
    jsLines.push(`  let ${varName} = ${initialValue};`);
  }
  
  // Extract useEffect
  const effectRegex = /useEffect\(\(\)\s*=>\s*\{([^}]+)\}/g;
  let effectMatch;
  while ((effectMatch = effectRegex.exec(componentCode)) !== null) {
    jsLines.push('  // Effect');
    jsLines.push(`  ${effectMatch[1].trim()}`);
  }
  
  // Extract event handlers
  const handlerRegex = /const\s+(handle[A-Z][a-zA-Z]*)\s*=\s*\(([^)]*)\)\s*=>\s*\{([^}]+)\}/g;
  let handlerMatch;
  while ((handlerMatch = handlerRegex.exec(componentCode)) !== null) {
    const handlerName = handlerMatch[1];
    const params = handlerMatch[2];
    const body = handlerMatch[3].trim();
    
    jsLines.push(`  function ${handlerName}(${params}) {`);
    jsLines.push(`    ${body}`);
    jsLines.push('  }');
  }
  
  if (jsLines.length > 0) {
    return `  // ${componentName}\n${jsLines.join('\n')}`;
  }
  
  return null;
}
