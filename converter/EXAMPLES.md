# Usage Examples

## Basic Usage

### 1. Upload React Project to S3

```javascript
// Frontend code
async function uploadProject(file) {
  const formData = new FormData();
  formData.append('file', file);
  
  const uploadResponse = await fetch('https://api.example.com/upload', {
    method: 'POST',
    body: formData
  });
  
  const { zipUrl } = await uploadResponse.json();
  return zipUrl;
}
```

### 2. Convert to WordPress Theme

```javascript
async function convertToWordPress(zipUrl) {
  const response = await fetch('https://api.example.com/convert', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ zipUrl })
  });
  
  const result = await response.json();
  return result;
}
```

### 3. Complete Flow

```javascript
async function handleConversion(file) {
  try {
    // Step 1: Upload
    console.log('Uploading project...');
    const zipUrl = await uploadProject(file);
    
    // Step 2: Convert
    console.log('Converting to WordPress...');
    const result = await convertToWordPress(zipUrl);
    
    if (result.success) {
      console.log('✓ Conversion successful!');
      console.log('Download:', result.downloadUrl);
      console.log('Stats:', result.stats);
      
      // Step 3: Download
      window.location.href = result.downloadUrl;
    } else {
      console.error('Conversion failed:', result.error);
    }
  } catch (error) {
    console.error('Error:', error);
  }
}
```

## React Component Examples

### Before Conversion (React)

```tsx
// HeroSection.tsx
import { useState } from 'react';
import heroImage from '@/assets/hero.jpg';

export const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  
  const handleClick = () => {
    setIsVisible(true);
  };
  
  return (
    <section className="hero h-screen bg-gradient-to-r from-blue-500 to-purple-600">
      <div className="container mx-auto px-4 flex items-center justify-center h-full">
        <div className="text-center text-white">
          <h1 className="text-6xl font-bold mb-4">Welcome</h1>
          <p className="text-xl mb-8">Building amazing websites</p>
          <button 
            onClick={handleClick}
            className="bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-gray-100"
          >
            Get Started
          </button>
          {isVisible && <p className="mt-4">Let's go!</p>}
        </div>
      </div>
      <img src={heroImage} alt="Hero" className="absolute inset-0 object-cover" />
    </section>
  );
};
```

### After Conversion (WordPress)

```php
<!-- template-parts/sections/hero-section.php -->
<?php
/**
 * Template Part: HeroSection
 */

$theme_uri = get_template_directory_uri();
?>

<section class="hero h-screen bg-gradient-to-r from-blue-500 to-purple-600">
  <div class="container mx-auto px-4 flex items-center justify-center h-full">
    <div class="text-center text-white">
      <h1 class="text-6xl font-bold mb-4">Welcome</h1>
      <p class="text-xl mb-8">Building amazing websites</p>
      <button class="bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-gray-100">
        Get Started
      </button>
    </div>
  </div>
  <img src="<?php echo esc_url($theme_uri . '/assets/images/hero.jpg'); ?>" 
       alt="Hero" 
       class="absolute inset-0 object-cover">
</section>
```

### JavaScript (Converted)

```javascript
// assets/js/main.js
(function() {
  "use strict";
  
  // HeroSection
  let isVisible = false;
  
  function handleClick() {
    isVisible = true;
    // Additional logic...
  }
  
  // Attach event listeners
  document.querySelectorAll('.hero button').forEach(btn => {
    btn.addEventListener('click', handleClick);
  });
})();
```

## Complex Component Examples

### List Rendering

**React:**
```tsx
const features = [
  { id: 1, title: 'Fast', icon: '⚡' },
  { id: 2, title: 'Modern', icon: '🚀' },
  { id: 3, title: 'Secure', icon: '🔒' }
];

return (
  <div className="grid grid-cols-3 gap-4">
    {features.map(feature => (
      <div key={feature.id} className="card">
        <span className="text-4xl">{feature.icon}</span>
        <h3 className="text-xl font-bold">{feature.title}</h3>
      </div>
    ))}
  </div>
);
```

**WordPress:**
```php
<?php
$features = [
  ['id' => 1, 'title' => 'Fast', 'icon' => '⚡'],
  ['id' => 2, 'title' => 'Modern', 'icon' => '🚀'],
  ['id' => 3, 'title' => 'Secure', 'icon' => '🔒']
];
?>

<div class="grid grid-cols-3 gap-4">
  <?php foreach ($features as $feature) : ?>
    <div class="card">
      <span class="text-4xl"><?php echo $feature['icon']; ?></span>
      <h3 class="text-xl font-bold"><?php echo esc_html($feature['title']); ?></h3>
    </div>
  <?php endforeach; ?>
</div>
```

### Conditional Rendering

**React:**
```tsx
const showBanner = true;
const user = { name: 'John' };

return (
  <div>
    {showBanner && (
      <div className="banner">Welcome!</div>
    )}
    {user ? (
      <p>Hello, {user.name}</p>
    ) : (
      <p>Please log in</p>
    )}
  </div>
);
```

**WordPress:**
```php
<?php
$show_banner = true;
$user = ['name' => 'John'];
?>

<div>
  <?php if ($show_banner) : ?>
    <div class="banner">Welcome!</div>
  <?php endif; ?>
  
  <?php if ($user) : ?>
    <p>Hello, <?php echo esc_html($user['name']); ?></p>
  <?php else : ?>
    <p>Please log in</p>
  <?php endif; ?>
</div>
```

## CSS Examples

### Before (React CSS)

```css
/* App.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --primary: 342 32% 55%;
    --secondary: 220 14% 96%;
    --background: 0 0% 100%;
    --foreground: 224 71% 4%;
  }
}

@layer components {
  .btn {
    @apply px-4 py-2 rounded-lg font-medium transition-colors;
  }
  
  .card {
    @apply bg-white shadow-lg rounded-xl p-6;
  }
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-fade-in {
  animation: fadeIn 0.6s ease-out;
}
```

### After (WordPress CSS)

**input.css** (Source):
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* CSS Variables */
:root {
  --primary: 342 32% 55%;
  --secondary: 220 14% 96%;
  --background: 0 0% 100%;
  --foreground: 224 71% 4%;
}

/* Components Layer */
@layer components {
  .btn {
    @apply px-4 py-2 rounded-lg font-medium transition-colors;
  }
  
  .card {
    @apply bg-white shadow-lg rounded-xl p-6;
  }
}

/* Animation */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-fade-in {
  animation: fadeIn 0.6s ease-out;
}
```

**style.css** (Compiled by Tailwind):
```css
/* Full compiled and minified Tailwind CSS with all utilities */
```

## JavaScript Hook Conversions

### useState

**React:**
```tsx
const [count, setCount] = useState(0);
const [isOpen, setIsOpen] = useState(false);
```

**WordPress JS:**
```javascript
let count = 0;
let isOpen = false;
```

### useEffect

**React:**
```tsx
useEffect(() => {
  console.log('Component mounted');
  
  return () => {
    console.log('Cleanup');
  };
}, []);
```

**WordPress JS:**
```javascript
document.addEventListener('DOMContentLoaded', () => {
  console.log('Component mounted');
});
```

### useRef

**React:**
```tsx
const buttonRef = useRef(null);

useEffect(() => {
  buttonRef.current?.focus();
}, []);
```

**WordPress JS:**
```javascript
const button = document.querySelector('.my-button');
button?.focus();
```

## API Response Examples

### Success Response

```json
{
  "success": true,
  "downloadUrl": "https://s3.amazonaws.com/themes/1678901234-wordpress-theme.zip",
  "stats": {
    "componentsConverted": 15,
    "cssFilesProcessed": 3,
    "assetsCopied": 24,
    "hasTailwind": true,
    "processingTime": "45.32s"
  }
}
```

### Error Response

```json
{
  "success": false,
  "error": "Failed to build CSS: npm install failed",
  "stack": "Error: Command failed: npm install\n    at ..."
}
```

## Integration Examples

### Next.js API Route

```typescript
// pages/api/convert.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import AWS from 'aws-sdk';

const lambda = new AWS.Lambda({
  region: 'us-east-1'
});

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  
  const { zipUrl } = req.body;
  
  try {
    const result = await lambda.invoke({
      FunctionName: 'react-to-wordpress-converter',
      Payload: JSON.stringify({ zipUrl })
    }).promise();
    
    const response = JSON.parse(result.Payload as string);
    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
```

### Express.js

```javascript
const express = require('express');
const AWS = require('aws-sdk');

const app = express();
const lambda = new AWS.Lambda({ region: 'us-east-1' });

app.post('/convert', async (req, res) => {
  const { zipUrl } = req.body;
  
  try {
    const result = await lambda.invoke({
      FunctionName: 'react-to-wordpress-converter',
      Payload: JSON.stringify({ zipUrl })
    }).promise();
    
    const response = JSON.parse(result.Payload);
    res.json(response);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(3000);
```

## Testing Examples

### Unit Test

```javascript
import { convertReactToPhp } from './converters/component-converter.js';

describe('Component Converter', () => {
  it('should convert className to class', () => {
    const input = '<div className="container">Test</div>';
    const output = convertReactToPhp(input, 'TestComponent');
    expect(output).toContain('class="container"');
  });
  
  it('should convert image paths', () => {
    const input = '<img src={heroImg} />';
    const output = convertReactToPhp(input, 'TestComponent');
    expect(output).toContain('<?php echo esc_url($theme_uri');
  });
});
```

### Integration Test

```javascript
import { handler } from './index.js';

describe('Lambda Handler', () => {
  it('should convert React project to WordPress theme', async () => {
    const event = {
      zipUrl: 'https://s3.amazonaws.com/test/project.zip'
    };
    
    const result = await handler(event);
    
    expect(result.statusCode).toBe(200);
    const body = JSON.parse(result.body);
    expect(body.success).toBe(true);
    expect(body.downloadUrl).toMatch(/\.zip$/);
  });
});
```

---

**More examples and use cases coming soon!**
