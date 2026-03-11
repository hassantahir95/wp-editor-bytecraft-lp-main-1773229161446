# React to WordPress Theme Converter

🚀 **100% Automated React to WordPress Theme Conversion**

This Lambda function converts React projects (with Tailwind CSS) into fully functional WordPress themes.

## Features

✅ **Complete Project Analysis**
- Detects all React components (.tsx, .jsx, .ts, .js)
- Identifies Tailwind CSS configuration
- Finds all CSS files
- Discovers all assets (images, fonts)

✅ **React to PHP Conversion**
- JSX → PHP/HTML
- className → class
- Props → PHP variables
- Imports → WordPress functions
- Image paths → get_template_directory_uri()
- Conditionals → PHP if/else
- Loops → PHP foreach

✅ **JavaScript Extraction**
- useState → let variables
- useEffect → event listeners
- useRef → querySelector
- Event handlers → addEventListener
- Adds Intersection Observer
- Adds smooth scroll
- Combines in main.js

✅ **CSS Build (CRITICAL)**
- Reads all CSS files
- Extracts :root variables
- Extracts @layer components
- Extracts @keyframes
- Creates input.css
- Runs npm install
- Runs npm run build:css
- Generates compiled style.css

✅ **Assets Organization**
- Copies all images
- Maintains folder structure
- Updates all paths
- Copies fonts

✅ **WordPress Theme Structure**
- style.css (theme header)
- functions.php (complete)
- header.php
- footer.php
- index.php
- template-parts/sections/
- assets/css/style.css (compiled)
- assets/js/main.js

## Architecture

```
converter/
├── index.js                          # Lambda handler
├── package.json                       # Dependencies
├── src/
│   ├── analyzers/
│   │   └── project-analyzer.js       # Analyze React project
│   ├── converters/
│   │   ├── component-converter.js    # React → PHP
│   │   └── javascript-extractor.js   # Extract & convert JS
│   ├── builders/
│   │   └── css-builder.js            # Build CSS with Tailwind
│   ├── generators/
│   │   └── theme-generator.js        # Generate WP theme files
│   └── utils/
│       ├── file-manager.js           # S3, zip, downloads
│       └── asset-copier.js           # Copy & organize assets
└── README.md
```

## Usage

### Deploy to AWS Lambda

1. Install dependencies:
```bash
cd converter
npm install
```

2. Create deployment package:
```bash
npm run zip
```

3. Upload to AWS Lambda:
- Runtime: Node.js 18.x or higher
- Handler: index.handler
- Timeout: 5 minutes
- Memory: 1024 MB

4. Set environment variables:
```
S3_BUCKET=your-wordpress-themes-bucket
```

### API Request

```javascript
POST /convert

{
  "zipUrl": "https://s3.amazonaws.com/bucket/react-project.zip"
}
```

### API Response

```javascript
{
  "success": true,
  "downloadUrl": "https://s3.amazonaws.com/bucket/wordpress-theme-123456.zip",
  "stats": {
    "componentsConverted": 15,
    "cssFilesProcessed": 3,
    "assetsCopied": 24,
    "hasTailwind": true,
    "processingTime": "45.32s"
  }
}
```

## Conversion Process

1. **Download & Extract** - Download React project from S3
2. **Analyze** - Detect components, CSS, assets
3. **Convert Components** - React → PHP templates
4. **Extract JavaScript** - Hooks → vanilla JS
5. **Build CSS** - Compile Tailwind CSS ⚡
6. **Copy Assets** - Organize images, fonts
7. **Generate Theme** - Create WP files
8. **Verify** - Check all critical files
9. **Zip & Upload** - Package and upload to S3
10. **Return URL** - Provide download link

## Output Structure

```
wordpress-theme.zip
├── style.css (theme header)
├── functions.php
├── index.php
├── header.php
├── footer.php
├── assets/
│   ├── css/
│   │   ├── input.css (source)
│   │   └── style.css (COMPILED ⚡)
│   ├── js/
│   │   └── main.js
│   └── images/
├── template-parts/
│   ├── sections/
│   │   ├── hero-section.php
│   │   ├── features-section.php
│   │   └── ...
│   └── components/
├── tailwind.config.js
├── package.json
└── postcss.config.js
```

## Verification Checklist

After conversion, the system verifies:

- ✅ style.css exists (compiled CSS, not empty)
- ✅ main.js exists (converted JavaScript)
- ✅ functions.php has CSS & JS enqueues
- ✅ All sections created in template-parts/
- ✅ All images copied to assets/images/

## Requirements

### Source Project
- React 18+
- Tailwind CSS 3+
- Standard src/ structure
- package.json with dependencies

### Lambda Environment
- Node.js 18+
- npm (included with Node)
- Write access to /tmp

## Error Handling

The converter includes comprehensive error handling:

- ✅ Validates all required files
- ✅ Fallback CSS if Tailwind build fails
- ✅ Cleanup on success and failure
- ✅ Detailed error messages
- ✅ Stack traces in development

## Testing Locally

```bash
cd converter
node test-local.js
```

Create `test-local.js`:

```javascript
import { handler } from './index.js';

const event = {
  zipUrl: 'https://example.com/react-project.zip'
};

handler(event)
  .then(result => console.log('Success:', result))
  .catch(error => console.error('Error:', error));
```

## Performance

- **Average conversion time**: 30-60 seconds
- **Typical memory usage**: 512-768 MB
- **Concurrent conversions**: Scales with Lambda

## Limitations

- Maximum zip size: 250 MB
- Processing timeout: 5 minutes
- Requires standard React structure
- Tailwind CSS must be configured

## Future Enhancements

- [ ] Support for React Router
- [ ] Custom post types generation
- [ ] ACF fields generation
- [ ] WooCommerce integration
- [ ] Gutenberg blocks conversion
- [ ] Multi-language support

## License

MIT

## Support

For issues or questions, open an issue on GitHub.

---

**Built with ❤️ for automated WordPress theme development**
