# LinkFlow Stats Frontend

Modern SaaS analytics frontend for visualizing short URL statistics, recent activity and visit metrics.

Built using Angular, AWS S3, CloudFront and Terraform.

---

# Features

- URL statistics dashboard
- Recent activity timeline
- Visit metrics visualization
- Responsive SaaS UI
- Minimal analytics charts
- CloudFront distribution
- S3 static hosting
- Terraform infrastructure provisioning
- GitHub Actions deployment pipeline

---

# Tech Stack

- Angular
- TypeScript
- SCSS
- Angular Router
- Angular HttpClient
- AWS S3
- AWS CloudFront
- Terraform
- GitHub Actions

---

# Project Structure

```bash
src/
  app/
    core/
    shared/
    pages/
    services/
    models/

terraform/
  providers.tf
  s3.tf
  cloudfront.tf
  variables.tf
  outputs.tf

scripts/
  deploy.sh
```

---

# UI Overview

The application follows a modern SaaS analytics design inspired by:

- Vercel
- Linear
- Plausible Analytics
- Stripe Dashboard

---

# Main Features

## Analytics Dashboard

Displays:

- total visits
- recent visits
- mini metrics
- activity timeline
- visits chart

---

## Search Experience

Users can:

- paste short URLs
- paste short codes
- retrieve analytics instantly

---

## Responsive Design

The application is fully responsive for:

- mobile
- tablet
- desktop

---

# API Integration

## Stats Endpoint

```http
GET /stats/{code}
```

---

## Example Response

```json
{
  "code": "aZ91xK",
  "totalVisits": 120,
  "recentVisits": [
    "2026-05-23T18:00:00Z"
  ],
  "todayVisits": 15,
  "weekVisits": 60,
  "monthVisits": 120
}
```

---

# Environment Configuration

## app.config.ts

```ts
export const APP_CONFIG = {
  API_BASE_URL: '',
  STATS_ENDPOINT: '/stats'
};
```

---

# Shared Architecture

The project uses:

- CoreModule
- SharedModule
- Lazy loaded pages
- Component-based architecture

---

# Styling System

Global styling is centralized in:

```bash
src/styles.scss
```

The application uses:

- CSS variables
- dark SaaS palette
- reusable UI styles

---

# Infrastructure

Terraform provisions:

- S3 bucket
- CloudFront distribution
- HTTPS delivery
- SPA routing configuration

---

# SPA Routing

CloudFront is configured to support Angular routes:

```text
403 → /index.html
404 → /index.html
```

---

# Local Development

## Install dependencies

```bash
npm install
```

---

## Run locally

```bash
ng serve
```

---

# Deployment

## Deploy using script

```bash
./scripts/deploy.sh
```

---

## Terraform Apply

```bash
terraform init
terraform apply
```

---

# GitHub Actions

Deployment pipeline includes:

- dependency installation
- Angular build
- Terraform apply
- S3 deployment
- CloudFront invalidation

---

# Future Improvements

- Real-time analytics
- Geographic insights
- Device statistics
- Exportable reports
- Authentication
- Team dashboards

---

# License

MIT
