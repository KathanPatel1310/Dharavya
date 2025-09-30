# Dharavya - Deployment Guide

This guide covers deploying the Dharavya application to production environments.

## Prerequisites

1. **Node.js**: Version 18.17.0 or higher
2. **Google Gemini API Key**: Required for AI features
   - Get your API key from: https://aistudio.google.com/app/apikey

## Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
GOOGLE_GENAI_API_KEY=your_google_gemini_api_key_here
GOOGLE_API_KEY=your_google_gemini_api_key_here
NODE_ENV=production
```

**Important**: Never commit `.env.local` to version control. Use `.env.example` as a template.

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables (copy `.env.example` to `.env.local` and fill in values)

3. Run development server:
   ```bash
   npm run dev
   ```

4. Open http://localhost:3000

## Production Build

1. Build the application:
   ```bash
   npm run build
   ```

2. Start production server:
   ```bash
   npm start
   ```

## Deployment Platforms

### Vercel (Recommended)

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Set environment variables in Vercel dashboard:
   - Go to Project Settings → Environment Variables
   - Add `GOOGLE_GENAI_API_KEY` and `GOOGLE_API_KEY`

### Netlify

1. Install Netlify CLI:
   ```bash
   npm i -g netlify-cli
   ```

2. Build and deploy:
   ```bash
   npm run build
   netlify deploy --prod
   ```

3. Set environment variables in Netlify dashboard:
   - Go to Site Settings → Environment Variables
   - Add `GOOGLE_GENAI_API_KEY` and `GOOGLE_API_KEY`

### Docker

1. Create a `Dockerfile`:
   ```dockerfile
   FROM node:18-alpine
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci --only=production
   COPY . .
   RUN npm run build
   EXPOSE 3000
   CMD ["npm", "start"]
   ```

2. Build and run:
   ```bash
   docker build -t dharavya .
   docker run -p 3000:3000 -e GOOGLE_GENAI_API_KEY=your_key dharavya
   ```

## Common Issues & Solutions

### Translation Feature Not Working

**Issue**: Translation API returns errors in production

**Solutions**:
1. Verify `GOOGLE_GENAI_API_KEY` is set in production environment
2. Check API key has proper permissions
3. Ensure the API route is using Node.js runtime (not Edge)
4. Check browser console for CORS or network errors

### Review System Not Working

**Issue**: Reviews not saving or loading

**Solutions**:
1. Check browser localStorage is enabled
2. Verify the component is client-side rendered
3. Check browser console for hydration errors
4. Clear browser cache and localStorage

### AI Features Failing

**Issue**: Chatbot, trip planner, or other AI features not responding

**Solutions**:
1. Verify API key is correctly set
2. Check Gemini API quota and billing
3. Review server logs for detailed error messages
4. Ensure `genkit` and `@genkit-ai/googleai` packages are installed
5. Verify the model name is correct (currently using `gemini-2.0-flash-exp`)

### Build Errors

**Issue**: Build fails with module errors

**Solutions**:
1. Delete `node_modules` and `.next` folders
2. Run `npm install` again
3. Check Node.js version (must be 18.17.0+)
4. Verify all dependencies in `package.json` are compatible

## Performance Optimization

1. **Enable caching**: Translation results are cached in localStorage
2. **Lazy loading**: Components use dynamic imports where appropriate
3. **Image optimization**: Next.js Image component is used throughout
4. **API batching**: Translation API batches requests to reduce latency

## Security Best Practices

1. **Never expose API keys**: Use environment variables only
2. **Validate inputs**: All API routes validate request data
3. **Rate limiting**: Consider adding rate limiting for API routes in production
4. **HTTPS only**: Always use HTTPS in production
5. **CSP headers**: Configure Content Security Policy headers

## Monitoring

1. **Error tracking**: Add Sentry or similar for error monitoring
2. **Analytics**: Add Google Analytics or Plausible
3. **Performance**: Use Vercel Analytics or similar
4. **Logs**: Check server logs regularly for issues

## Support

For issues or questions:
- Check the GitHub repository issues
- Review the console logs for detailed error messages
- Ensure all environment variables are correctly set

## Version Information

- Next.js: 14.2.6
- React: 18.3.1
- Node.js: >=18.17.0
- Genkit: latest
