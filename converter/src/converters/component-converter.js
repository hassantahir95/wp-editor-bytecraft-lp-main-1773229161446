/**
 * Component Converter - Convert React components to PHP templates
 */

import fs from 'fs-extra';
import path from 'path';

/**
 * Convert React components to PHP templates
 */
export async function convertComponents(projectData, sourcePath, outputPath) {
  const phpTemplates = [];
  
  for (const component of projectData.components) {
    console.log(`Converting ${component.name} (${component.type})...`);
    
    const phpCode = convertReactToPhp(component.content, component.name, projectData);
    
    // Determine output path based on component type
    let outputFile;
    if (component.isLayout) {
      if (component.name.toLowerCase().includes('header')) {
        outputFile = path.join(outputPath, 'header.php');
      } else if (component.name.toLowerCase().includes('footer')) {
        outputFile = path.join(outputPath, 'footer.php');
      } else {
        outputFile = path.join(outputPath, 'template-parts', `${kebabCase(component.name)}.php`);
      }
    } else if (component.isSection) {
      outputFile = path.join(outputPath, 'template-parts', 'sections', `${kebabCase(component.name)}.php`);
    } else {
      outputFile = path.join(outputPath, 'template-parts', 'components', `${kebabCase(component.name)}.php`);
    }
    
    await fs.ensureDir(path.dirname(outputFile));
    await fs.writeFile(outputFile, phpCode);
    
    phpTemplates.push({
      originalName: component.name,
      outputPath: outputFile,
      type: component.type
    });
  }
  
  return phpTemplates;
}

/**
 * Convert React JSX to PHP
 */
function convertReactToPhp(jsxCode, componentName, projectData) {
  let phpCode = jsxCode;
  
  // Remove imports
  phpCode = phpCode.replace(/import\s+.*?from\s+['"].*?['"];?\s*/g, '');
  phpCode = phpCode.replace(/import\s+['"].*?['"];?\s*/g, '');
  
  // Remove export statements
  phpCode = phpCode.replace(/export\s+(default\s+)?/g, '');
  
  // Extract component function/const
  const componentRegex = new RegExp(`(const|function)\\s+${componentName}\\s*=?\\s*\\(?.*?\\)?\\s*(?:=>\\s*)?\\{([\\s\\S]*?)\\}\\s*;?\\s*$`, 'm');
  const match = phpCode.match(componentRegex);
  
  if (match) {
    phpCode = match[2] || phpCode;
  }
  
  // Remove return statement wrapper
  phpCode = phpCode.replace(/return\s*\(\s*/g, '');
  phpCode = phpCode.replace(/\s*\);?\s*$/g, '');
  phpCode = phpCode.replace(/return\s+/g, '');
  
  // Convert JSX expressions to PHP
  phpCode = convertJsxExpressions(phpCode);
  
  // Convert className to class
  phpCode = phpCode.replace(/className=/g, 'class=');
  
  // Convert image imports to WordPress paths
  phpCode = convertImagePaths(phpCode);
  
  // Convert event handlers
  phpCode = phpCode.replace(/onClick=\{.*?\}/g, '');
  phpCode = phpCode.replace(/onChange=\{.*?\}/g, '');
  phpCode = phpCode.replace(/onSubmit=\{.*?\}/g, '');
  
  // Add PHP opening tag
  phpCode = `<?php\n/**\n * Template Part: ${componentName}\n */\n\n$theme_uri = get_template_directory_uri();\n?>\n\n${phpCode}`;
  
  return phpCode;
}

/**
 * Convert JSX expressions to PHP
 */
function convertJsxExpressions(code) {
  // Convert {variable} to <?php echo $variable; ?>
  code = code.replace(/\{([a-zA-Z_$][a-zA-Z0-9_$]*)\}/g, '<?php echo esc_html($$1); ?>');
  
  // Convert {variable.property} to <?php echo $variable['property']; ?>
  code = code.replace(/\{([a-zA-Z_$][a-zA-Z0-9_$]*)\.([a-zA-Z_$][a-zA-Z0-9_$]*)\}/g, 
    '<?php echo esc_html($$1[\'$2\']); ?>');
  
  // Convert ternary operators
  code = code.replace(/\{(.+?)\s*\?\s*(.+?)\s*:\s*(.+?)\}/g, 
    '<?php echo $1 ? $2 : $3; ?>');
  
  // Convert logical AND
  code = code.replace(/\{(.+?)\s*&&\s*(.+?)\}/g, 
    '<?php if ($1) : ?>$2<?php endif; ?>');
  
  return code;
}

/**
 * Convert image paths to WordPress paths
 */
function convertImagePaths(code) {
  // Convert src={imageName} to src="<?php echo esc_url($theme_uri . '/assets/images/...'); ?>"
  code = code.replace(/src=\{([a-zA-Z_$][a-zA-Z0-9_$]*)\}/g, 
    'src="<?php echo esc_url($theme_uri . \'/assets/images/$1\'); ?>"');
  
  // Convert relative paths
  code = code.replace(/src=["']\.\.\/assets\/(.+?)["']/g, 
    'src="<?php echo esc_url($theme_uri . \'/assets/$1\'); ?>"');
  
  code = code.replace(/src=["']\.\/assets\/(.+?)["']/g, 
    'src="<?php echo esc_url($theme_uri . \'/assets/$1\'); ?>"');
  
  // Convert @/ paths
  code = code.replace(/src=["']@\/assets\/(.+?)["']/g, 
    'src="<?php echo esc_url($theme_uri . \'/assets/$1\'); ?>"');
  
  return code;
}

/**
 * Convert string to kebab-case
 */
function kebabCase(str) {
  return str
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .toLowerCase();
}
