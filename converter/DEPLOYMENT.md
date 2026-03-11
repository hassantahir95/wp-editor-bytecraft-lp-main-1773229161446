# Deployment Guide

## AWS Lambda Deployment

### Prerequisites

1. AWS Account with appropriate permissions
2. AWS CLI configured
3. S3 bucket for storing converted themes

### Step 1: Prepare Deployment Package

```bash
cd converter
npm install --production
npm run zip
```

This creates `converter.zip` containing all code and dependencies.

### Step 2: Create Lambda Function

#### Via AWS Console

1. Go to AWS Lambda Console
2. Click "Create function"
3. Choose "Author from scratch"
4. Configuration:
   - **Function name**: `react-to-wordpress-converter`
   - **Runtime**: Node.js 18.x
   - **Architecture**: x86_64
5. Click "Create function"

#### Via AWS CLI

```bash
aws lambda create-function \
  --function-name react-to-wordpress-converter \
  --runtime nodejs18.x \
  --role arn:aws:iam::YOUR_ACCOUNT:role/lambda-execution-role \
  --handler index.handler \
  --zip-file fileb://converter.zip \
  --timeout 300 \
  --memory-size 1024 \
  --environment Variables="{S3_BUCKET=your-themes-bucket}"
```

### Step 3: Configure Lambda

#### Function Settings

- **Timeout**: 5 minutes (300 seconds)
- **Memory**: 1024 MB (recommended)
- **Ephemeral storage**: 512 MB (default is enough)

#### Environment Variables

```
S3_BUCKET=your-wordpress-themes-bucket
NODE_ENV=production
```

#### IAM Role Permissions

The Lambda execution role needs:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "logs:CreateLogGroup",
        "logs:CreateLogStream",
        "logs:PutLogEvents"
      ],
      "Resource": "arn:aws:logs:*:*:*"
    },
    {
      "Effect": "Allow",
      "Action": [
        "s3:GetObject",
        "s3:PutObject",
        "s3:PutObjectAcl"
      ],
      "Resource": [
        "arn:aws:s3:::your-input-bucket/*",
        "arn:aws:s3:::your-themes-bucket/*"
      ]
    }
  ]
}
```

### Step 4: Create API Gateway (Optional)

For HTTP access:

1. Go to API Gateway Console
2. Create REST API
3. Create POST method
4. Integration type: Lambda Function
5. Enable CORS
6. Deploy API

Example endpoint:
```
POST https://api.example.com/prod/convert
```

### Step 5: Test Deployment

```bash
aws lambda invoke \
  --function-name react-to-wordpress-converter \
  --payload '{"zipUrl":"https://s3.amazonaws.com/bucket/project.zip"}' \
  response.json

cat response.json
```

## Local Development

### Setup

```bash
cd converter
npm install
```

### Run Tests

```bash
npm test
```

### Environment Variables

Create `.env` file:

```
S3_BUCKET=local-test-bucket
NODE_ENV=development
```

## Monitoring

### CloudWatch Logs

Lambda automatically logs to CloudWatch:
- Log group: `/aws/lambda/react-to-wordpress-converter`
- Retention: 7 days (configurable)

### Key Metrics

- Invocation count
- Duration
- Error rate
- Throttles

### Alarms

Set up CloudWatch alarms for:
- Error rate > 5%
- Duration > 4 minutes
- Throttles > 0

## Troubleshooting

### Common Issues

#### 1. Timeout Errors

**Problem**: Function times out before completing

**Solution**: 
- Increase timeout (max 15 minutes)
- Increase memory (faster CPU)
- Optimize code

#### 2. Out of Memory

**Problem**: Function runs out of memory

**Solution**:
- Increase memory allocation
- Optimize asset processing
- Process files in chunks

#### 3. npm install Fails

**Problem**: Dependencies fail to install

**Solution**:
- Check /tmp space (512 MB limit)
- Use --production flag
- Pre-bundle dependencies

#### 4. S3 Upload Fails

**Problem**: Cannot upload to S3

**Solution**:
- Check IAM permissions
- Verify bucket exists
- Check bucket region

### Debug Mode

Enable detailed logging:

```javascript
// In index.js
process.env.DEBUG = 'true';
```

## Performance Optimization

### Tips

1. **Reuse Connections**: Lambda containers are reused
2. **Parallel Processing**: Process independent tasks concurrently
3. **Minimize Dependencies**: Only include necessary packages
4. **Use Layers**: Share common dependencies
5. **Lazy Loading**: Load modules only when needed

### Benchmarks

- Small project (< 50 files): 15-30 seconds
- Medium project (50-200 files): 30-60 seconds
- Large project (> 200 files): 60-120 seconds

## Scaling

### Concurrency

- Default: 1000 concurrent executions
- Reserved concurrency: Set to limit
- Provisioned concurrency: Pre-warm containers

### Cost Optimization

- Use smaller memory for simple projects
- Set appropriate timeout
- Clean up /tmp directory
- Monitor unused functions

## Security

### Best Practices

1. Use IAM roles, not access keys
2. Encrypt environment variables
3. Validate input URLs
4. Scan uploaded files
5. Use VPC if needed
6. Enable AWS X-Ray tracing

### Input Validation

```javascript
// Validate zipUrl
const urlPattern = /^https:\/\/s3\.amazonaws\.com\/.+\.zip$/;
if (!urlPattern.test(zipUrl)) {
  throw new Error('Invalid zip URL');
}
```

## CI/CD Integration

### GitHub Actions

```yaml
name: Deploy Lambda

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Install dependencies
        run: |
          cd converter
          npm install --production
      
      - name: Create deployment package
        run: |
          cd converter
          zip -r ../converter.zip .
      
      - name: Deploy to Lambda
        uses: aws-actions/configure-aws-credentials@v1
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: us-east-1
      
      - name: Update Lambda function
        run: |
          aws lambda update-function-code \
            --function-name react-to-wordpress-converter \
            --zip-file fileb://converter.zip
```

## Maintenance

### Regular Tasks

- Review CloudWatch logs weekly
- Update dependencies monthly
- Test with sample projects
- Monitor costs
- Update documentation

### Version Management

- Tag releases: `v1.0.0`, `v1.1.0`
- Use Lambda versions and aliases
- Keep previous versions for rollback

## Support

For issues:
1. Check CloudWatch logs
2. Review error messages
3. Test locally first
4. Open GitHub issue

---

**Last Updated**: 2026-03-11
