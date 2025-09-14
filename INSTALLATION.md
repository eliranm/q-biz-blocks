# Q-Biz Blocks - Installation Guide

This guide will walk you through setting up and deploying your Q-Biz Blocks Shopify app.

## Prerequisites

Before you begin, make sure you have:

- [ ] Node.js 18+ installed
- [ ] A Shopify Partner account
- [ ] A development store
- [ ] Git installed
- [ ] A Vercel account (for deployment)

## Step 1: Create a Shopify App

1. Go to your [Shopify Partner Dashboard](https://partners.shopify.com/)
2. Click "Apps" in the sidebar
3. Click "Create app"
4. Choose "Create app manually"
5. Fill in the app details:
   - **App name**: Q-Biz Blocks
   - **App URL**: `https://your-app-url.vercel.app` (we'll update this later)
   - **Allowed redirection URL(s)**: 
     - `https://your-app-url.vercel.app/auth/callback`
     - `https://your-app-url.vercel.app/auth/shopify/callback`
     - `https://your-app-url.vercel.app/api/auth/callback`

6. Click "Create app"
7. Go to "Configuration" tab
8. Note down your **API key** and **API secret key**

## Step 2: Set Up the App Locally

1. **Clone and setup the app:**
   ```bash
   # Run the setup script
   ./setup.sh
   ```

2. **Configure environment variables:**
   ```bash
   # Edit the .env file
   nano .env
   ```

   Update the following values:
   ```env
   SHOPIFY_API_KEY=your_api_key_here
   SHOPIFY_API_SECRET=your_api_secret_here
   SCOPES=write_products,read_themes,write_themes
   HOST=https://your-app-url.vercel.app
   SHOPIFY_APP_URL=https://your-app-url.vercel.app
   ```

3. **Test locally:**
   ```bash
   # Start development server
   npm run dev
   ```

## Step 3: Deploy to Vercel

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/q-biz-blocks.git
   git push -u origin main
   ```

2. **Deploy to Vercel:**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "New Project"
   - Import your GitHub repository
   - Set the following environment variables:
     - `SHOPIFY_API_KEY`
     - `SHOPIFY_API_SECRET`
     - `SCOPES`
     - `HOST` (will be your Vercel URL)
     - `SHOPIFY_APP_URL` (will be your Vercel URL)
   - Click "Deploy"

3. **Update Shopify App Configuration:**
   - Go back to your Shopify Partner Dashboard
   - Update the App URL with your Vercel URL
   - Update the redirection URLs with your Vercel URL

## Step 4: Install on a Development Store

1. **Get the installation URL:**
   - In your Shopify Partner Dashboard, go to your app
   - Click "Test your app"
   - Select your development store
   - Copy the installation URL

2. **Install the app:**
   - Visit the installation URL
   - Click "Install app"
   - Grant the requested permissions

## Step 5: Test the Theme Extension

1. **Go to your theme editor:**
   - In your Shopify admin, go to Online Store > Themes
   - Click "Customize" on your current theme

2. **Add the text block:**
   - Click "Add block" in any section
   - Look for "Q-Biz Text Block" in the available blocks
   - Add it to your desired section

3. **Customize the block:**
   - Click on the text block
   - Use the settings panel to customize:
     - Text content
     - Font size
     - Colors
     - Alignment
     - Padding and margins
     - Borders and shadows

4. **Save and preview:**
   - Click "Save"
   - Preview your store to see the text block in action

## Step 6: Submit for Review (Optional)

If you want to publish your app to the Shopify App Store:

1. **Complete app information:**
   - App description
   - Screenshots
   - App icon
   - Privacy policy
   - Terms of service

2. **Submit for review:**
   - Go to your app in Partner Dashboard
   - Click "Submit for review"
   - Wait for Shopify's review process

## Troubleshooting

### Common Issues

1. **"App not found" error:**
   - Check that your app URL is correct
   - Ensure the app is deployed and accessible

2. **Authentication errors:**
   - Verify your API key and secret are correct
   - Check that redirection URLs match exactly

3. **Theme extension not showing:**
   - Make sure the app is installed on the store
   - Check that the theme supports app blocks
   - Verify the extension is properly configured

4. **Styling issues:**
   - Check browser console for CSS errors
   - Verify the Liquid template syntax
   - Test on different themes

### Getting Help

- Check the [Shopify App Development documentation](https://shopify.dev/docs/apps)
- Join the [Shopify Partners Slack community](https://shopifypartners.slack.com/)
- Open an issue on this repository

## Next Steps

Once your app is working:

1. **Add more features:**
   - Multiple text blocks
   - Rich text editor
   - Custom fonts
   - Animation effects

2. **Improve the admin interface:**
   - Better preview
   - Bulk operations
   - Export/import settings

3. **Add analytics:**
   - Track usage
   - Performance metrics
   - User feedback

4. **Monetize:**
   - Add premium features
   - Implement subscription model
   - Create different tiers

## Support

For questions or issues:
- Open a GitHub issue
- Contact the development team
- Check the documentation

Happy coding! 🚀
