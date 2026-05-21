#!/bin/bash
set -e

# Load environment variables if provided
if [ -f .env ]; then
  export $(cat .env | xargs)
fi

echo "1. Provisioning Infrastructure with Terraform..."
cd terraform
terraform init
terraform apply -auto-approve

# Fetch output variables dynamically from Terraform state
BUCKET_NAME=$(terraform output -raw s3_bucket_name)
DISTRIBUTION_ID=$(terraform output -raw cloudfront_distribution_id)
cd ..

echo "2. Installing dependencies..."
npm install

echo "3. Building Angular application..."
npm run build

echo "4. Syncing to S3 bucket $BUCKET_NAME..."
aws s3 sync dist/linkflow-statsfrontend/browser/ s3://$BUCKET_NAME --delete

echo "5. Invalidating CloudFront distribution $DISTRIBUTION_ID..."
aws cloudfront create-invalidation --distribution-id $DISTRIBUTION_ID --paths "/*"

echo "Deployment complete!"
