# 🚀 Quick Start Guide

## Get Started in 5 Minutes

### Step 1: Install Dependencies

```bash
cd converter
npm install
```

**Expected output**: ~163 packages installed

### Step 2: Understand the Structure

```
converter/
├── index.js              # Main Lambda handler
├── src/                  # Core modules
│   ├── analyzers/       # Project analysis
│   ├── converters/      # React → PHP & JS
│   ├── builders/        # CSS compilation
│   ├── generators/      # WordPress theme
│   └── utils/           # File operations
└── Documentation files
```

### Step 3: Local Testing (Optional)

```bash
npm test
```

This will:
1. Create a test React project
2. Convert it to WordPress theme
3. Show the results

### Step 4: Deploy to AWS Lambda

#### Quick Deploy (AWS Console)

1. **Create zip**:
   ```bash
   npm run zip
   ```

2. **Go to AWS Lambda Console**

3. **Create Function**:
   - Name: `react-to-wordpress-converter`
   - Runtime: Node.js 18.x
   - Upload: `converter.zip`

4. **Configure**:
   - Timeout: 300 seconds (5 minutes)
   - Memory: 1024 MB
   - Environment: `S3_BUCKET=your-bucket-name`

#### Deploy via AWS CLI

```bash
# Create function
aws lambda create-function \
  --function-name react-to-wordpress-converter \
  --runtime nodejs18.x \
  --role arn:aws:iam::YOUR_ACCOUNT:role/lambda-role \
  --handler index.handler \
  --zip-file fileb://converter.zip \
  --timeout 300 \
  --memory-size 1024 \
  --environment Variables="{S3_BUCKET=your-bucket}"
```

### Step 5: Test the Lambda

```bash
aws lambda invoke \
  --function-name react-to-wordpress-converter \
  --payload '{"zipUrl":"https://s3.amazonaws.com/bucket/project.zip"}' \
  response.json

cat response.json
```

**Expected response**:
```json
{
  "statusCode": 200,
  "body": {
    "success": true,
    "downloadUrl": "https://s3.amazonaws.com/.../theme.zip",
    "stats": {
      "componentsConverted": 15,
      "cssFilesProcessed": 3,
      "assetsCopied": 24,
      "hasTailwind": true,
      "processingTime": "45.32s"
    }
  }
}
```

### Step 6: Use from Your App

```javascript
// Upload React project to S3 first
const zipUrl = await uploadToS3(reactProjectZip);

// Convert to WordPress theme
const response = await fetch(LAMBDA_API_URL, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ zipUrl })
});

const { downloadUrl } = await response.json();

// Download WordPress theme
window.location.href = downloadUrl;
```

## 📋 Checklist

Before deployment:

- [ ] Dependencies installed (`npm install`)
- [ ] S3 bucket created
- [ ] IAM role configured with S3 permissions
- [ ] Lambda timeout set to 5 minutes
- [ ] Lambda memory set to 1024 MB
- [ ] Environment variable `S3_BUCKET` set

After deployment:

- [ ] Test with sample React project
- [ ] Verify WordPress theme downloads
- [ ] Check theme activates in WordPress
- [ ] Verify styling works (Tailwind CSS)
- [ ] Verify JavaScript works
- [ ] Check images load correctly

## 🎯 Common Use Cases

### Use Case 1: Simple Landing Page

**Input**: React landing page with Tailwind  
**Output**: WordPress theme ready to use  
**Time**: ~30 seconds

### Use Case 2: Multi-Section Website

**Input**: React app with Hero, Features, Testimonials, FAQ  
**Output**: WordPress theme with all sections  
**Time**: ~45 seconds

### Use Case 3: Complex Application

**Input**: React app with routing, state, complex components  
**Output**: WordPress theme with simplified structure  
**Time**: ~60 seconds

## ⚡ Quick Tips

### Tip 1: Speed Up Builds
Increase Lambda memory to 2048 MB for faster processing.

### Tip 2: Debugging
Check CloudWatch logs for detailed conversion steps.

### Tip 3: Cost Optimization
Use smaller memory (512 MB) for simple projects.

### Tip 4: Custom Styling
The converter preserves all custom CSS and Tailwind classes.

### Tip 5: Asset Paths
All asset paths are automatically updated to WordPress standards.

## 🔍 What Gets Converted

### React Components → PHP Templates
```tsx
// HeroSection.tsx
export const HeroSection = () => {
  return <section className="hero">...</section>;
};
```
↓
```php
<!-- hero-section.php -->
<?php /* Template Part: HeroSection */ ?>
<section class="hero">...</section>
```

### React Hooks → Vanilla JavaScript
```tsx
const [count, setCount] = useState(0);
```
↓
```javascript
let count = 0;
```

### Tailwind CSS → Compiled CSS
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```
↓
```css
/* Fully compiled and minified Tailwind CSS */
```

### Image Imports → WordPress Paths
```tsx
import hero from '@/assets/hero.jpg';
<img src={hero} />
```
↓
```php
<img src="<?php echo get_template_directory_uri() . '/assets/images/hero.jpg'; ?>" />
```

## 📚 Next Steps

1. **Read the full documentation**:
   - [README.md](README.md) - Complete documentation
   - [ARCHITECTURE.md](ARCHITECTURE.md) - System design
   - [EXAMPLES.md](EXAMPLES.md) - More examples

2. **Customize the converter**:
   - Modify CSS extraction logic
   - Add custom transformations
   - Extend WordPress theme generation

3. **Set up monitoring**:
   - CloudWatch alarms
   - Error notifications
   - Performance tracking

4. **Scale your deployment**:
   - Add API Gateway
   - Set up CDN
   - Configure auto-scaling

## 🆘 Need Help?

- **Check logs**: CloudWatch Logs
- **Read docs**: All documentation in `converter/`
- **Test locally**: `npm test`
- **Common issues**: See DEPLOYMENT.md

## 🎉 You're Ready!

Your React to WordPress converter is now set up and ready to use.

**Happy converting!** 🚀

---

**Questions?** Check the full documentation or open an issue.
