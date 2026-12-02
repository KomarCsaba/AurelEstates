# Lighthouse Performance Measurement Guide

This document describes how to run and interpret Lighthouse audits for the Aurel Estates project.

## Running Lighthouse

### Via CLI (Recommended)

```bash
# Install Lighthouse CLI globally
npm install -g lighthouse

# Run against local development server (ensure `npm run dev` is running)
lighthouse http://localhost:3000/en --output=html --output-path=./lighthouse-report.html --view

# Run against production URL
lighthouse https://aurel-estates.vercel.app/en --output=html --output-path=./lighthouse-report.html --view
```

### Via Chrome DevTools

1. Open Chrome DevTools (F12)
2. Go to the **Lighthouse** tab
3. Select categories: Performance, Accessibility, Best Practices, SEO
4. Select device: Mobile and/or Desktop
5. Click **Analyze page load**

### CI/CD Integration

Add to `.github/workflows/check.yml`:

```yaml
- name: Run Lighthouse CI
  uses: treosh/lighthouse-ci-action@v11
  with:
    urls: |
      https://aurel-estates.vercel.app/en
      https://aurel-estates.vercel.app/en/properties
      https://aurel-estates.vercel.app/en/properties/duna-loggia
    configPath: ./lighthouserc.json
    uploadArtifacts: true
```

Create `lighthouserc.json`:

```json
{
  "ci": {
    "collect": {
      "numberOfRuns": 3,
      "startServerCommand": "npm run start",
      "url": [
        "http://localhost:3000/en",
        "http://localhost:3000/en/properties",
        "http://localhost:3000/en/properties/duna-loggia"
      ]
    },
    "assert": {
      "assertions": {
        "categories:performance": ["error", { "minScore": 0.9 }],
        "categories:accessibility": ["error", { "minScore": 1.0 }],
        "categories:best-practices": ["error", { "minScore": 0.9 }],
        "categories:seo": ["error", { "minScore": 0.9 }]
      }
    }
  }
}
```

## Key Metrics to Monitor

### Performance
- **Largest Contentful Paint (LCP)** - Target: < 2.5s
- **First Input Delay (FID)** - Target: < 100ms
- **Cumulative Layout Shift (CLS)** - Target: < 0.1
- **First Contentful Paint (FCP)** - Target: < 1.8s
- **Time to Interactive (TTI)** - Target: < 3.8s
- **Total Blocking Time (TBT)** - Target: < 200ms

### Accessibility
- Target score: **100/100**
- No critical violations
- Proper heading hierarchy
- Alt text for all images
- Sufficient color contrast
- Keyboard navigable

### Best Practices
- Target score: **> 90/100**
- No console errors
- Secure HTTPS
- Proper CSP headers
- No deprecated APIs

### SEO
- Target score: **> 90/100**
- Meta description present
- Valid hreflang for i18n
- Structured data (JSON-LD)
- Mobile-friendly

## Current Baseline (as of 2026-12-02)

| Page | Performance | Accessibility | Best Practices | SEO | LCP | FCP | CLS | TBT |
|------|-------------|---------------|----------------|-----|-----|-----|-----|-----|
| Home (/en) | 57 | 96 | 96 | 69 | 4.3s | 1.0s | 0 | 1,940ms |
| Catalogue (/en/properties) | 100 | 100 | 96 | 66 | 0.8s | 0.8s | 0.016 | 90ms |
| Property Detail (/en/properties/duna-loggia) | 83 | 100 | 96 | 69 | 3.6s | 2.6s | 0 | 210ms |

*Measured with Lighthouse 13.6.0 on mobile emulation (Moto G Power 2022).*

## Optimization Checklist

### Performance
- [ ] Enable Next.js Image Optimization for all images
- [ ] Implement proper caching headers
- [ ] Minimize JavaScript bundles
- [ ] Use dynamic imports for heavy components
- [ ] Optimize font loading (preload, font-display: swap)
- [ ] Enable compression (gzip/brotli)

### Accessibility
- [ ] Add skip-to-content link
- [ ] Ensure all images have alt text
- [ ] Verify heading hierarchy (h1 → h2 → h3)
- [ ] Test keyboard navigation
- [ ] Check color contrast ratios
- [ ] Add ARIA labels where needed

### Best Practices
- [ ] Remove console.log statements
- [ ] Add security headers (CSP, HSTS)
- [ ] Validate all external links
- [ ] Ensure no mixed content

### SEO
- [ ] Add structured data (Property, Organization)
- [ ] Verify sitemap.xml and robots.txt
- [ ] Check hreflang implementation
- [ ] Optimize meta titles/descriptions

## Reporting

Save Lighthouse HTML reports to `docs/lighthouse/` with timestamped filenames:
- `lighthouse-home-YYYY-MM-DD.html`
- `lighthouse-catalogue-YYYY-MM-DD.html`
- `lighthouse-property-YYYY-MM-DD.html`

Track score trends over time to detect regressions.