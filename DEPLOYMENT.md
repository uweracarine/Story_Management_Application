# Deployment Guide

## Prerequisites

- Node.js v14+
- npm or yarn
- Git
- A hosting platform (Vercel, Netlify, GitHub Pages, etc.)

## Build for Production

```bash
# Install dependencies
npm install

# Build the application
npm run build

# Preview the build locally
npm run preview
```

The `dist/` folder contains the production-ready files.

## Deployment Options

### Option 1: Vercel (Recommended)

**Easiest deployment option**

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Connect your GitHub repository
4. Click "Deploy"
5. Configure environment variables in Vercel dashboard

```
VITE_API_URL=https://your-backend-api.com
VITE_USE_MOCK_DATA=false
```

### Option 2: Netlify

**Another popular option**

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Build command: `npm run build`
6. Publish directory: `dist`
7. Add environment variables in "Site Settings → Build & Deploy"

### Option 3: GitHub Pages

**Free hosting from GitHub**

1. Update `package.json`:
```json
{
  "homepage": "https://username.github.io/repo-name"
}
```

2. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

3. Add deploy scripts:
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

4. Deploy:
```bash
npm run deploy
```

### Option 4: Docker Deployment

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=0 /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Build and run:
```bash
docker build -t story-app .
docker run -p 80:80 story-app
```

## Environment Variables

### Production

Set these environment variables on your hosting platform:

```
VITE_API_URL=https://your-production-api.com
VITE_USE_MOCK_DATA=false
```

### Development

Create `.env.local`:

```
VITE_API_URL=http://localhost:3000
VITE_USE_MOCK_DATA=true
```

## Post-Deployment Checklist

- [ ] Test all pages load correctly
- [ ] Test authentication (login/logout)
- [ ] Test story CRUD operations
- [ ] Check API connections work
- [ ] Verify background images load
- [ ] Test on mobile devices
- [ ] Check browser console for errors
- [ ] Verify CORS is configured on backend

## Troubleshooting

### CORS Issues

If you get CORS errors:

1. Check backend has CORS enabled
2. Verify API URL is correct
3. Check if backend is running
4. Update API URL in environment variables

### Styles Not Loading

- Clear browser cache
- Check CSS is bundled in `dist/`
- Verify no path issues in CSS imports

### API 404 Errors

- Verify backend is running
- Check API endpoint URLs are correct
- Ensure access token is included in headers
- Check network tab in DevTools

## Performance Optimization

### Already Optimized

- ✅ Code splitting with React
- ✅ CSS minification
- ✅ Asset optimization
- ✅ Lazy loading ready

### Further Optimization

1. Enable Gzip compression on server
2. Use CDN for static assets
3. Add caching headers
4. Consider image optimization

## Monitoring

After deployment, monitor:

- Browser console for errors
- Network requests for failures
- User feedback for issues
- Analytics for performance

## Rollback

To rollback to a previous version:

1. Git: `git revert <commit-hash>`
2. Redeploy from your hosting platform
3. Or redeploy from previous build

## Support

For deployment issues:
1. Check environment variables
2. Check backend is running
3. Verify API endpoints
4. Check browser DevTools
5. Open GitHub issue with details
