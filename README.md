# Q-Biz Blocks - Shopify App

A modern Shopify app that adds customizable text blocks to any theme. This app provides a theme extension that allows merchants to add text blocks with full customization options.

## Features

- 🎨 **Customizable Text Blocks** - Add text blocks with custom styling
- 🎯 **Theme Extension** - Works with any Shopify theme
- ⚡ **Modern Stack** - Built with React, TypeScript, and Shopify's latest tools
- 📱 **Responsive Design** - Mobile-friendly text blocks
- 🎨 **Visual Editor** - Easy-to-use admin interface
- 🔧 **Developer Friendly** - Clean, maintainable code

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Backend**: Node.js, Express
- **UI**: Shopify Polaris
- **Database**: SQLite (development), PostgreSQL (production)
- **Deployment**: Vercel
- **Theme Extension**: Liquid templates

## Quick Start

### 1. Prerequisites

- Node.js 18+ 
- Shopify CLI 3.0+
- A Shopify Partner account
- A development store

### 2. Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd q-biz-blocks

# Install dependencies
npm install

# Install frontend dependencies
cd web/frontend
npm install
cd ../..
```

### 3. Environment Setup

```bash
# Copy environment file
cp env.example .env

# Edit .env with your Shopify app credentials
# Get these from your Shopify Partner dashboard
```

Required environment variables:
- `SHOPIFY_API_KEY` - Your app's API key
- `SHOPIFY_API_SECRET` - Your app's API secret
- `HOST` - Your app's URL (e.g., https://your-app.vercel.app)

### 4. Development

```bash
# Start the development server
npm run dev

# Or use Shopify CLI
shopify app dev
```

### 5. Deploy to Vercel

1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

## App Structure

```
q-biz-blocks/
├── extensions/
│   └── q-biz-text-block/          # Theme extension
│       ├── shopify.extension.toml
│       └── blocks/
│           └── q-biz-text-block.liquid
├── web/
│   ├── frontend/                   # React frontend
│   │   ├── src/
│   │   ├── package.json
│   │   └── vite.config.js
│   ├── api/                        # API routes
│   ├── auth.js                     # Authentication
│   ├── server.js                   # Express server
│   └── index.js                    # App entry point
├── package.json
├── shopify.app.toml
└── vercel.json
```

## Theme Extension Usage

Once installed, merchants can:

1. Go to their theme editor
2. Add a new block
3. Select "Q-Biz Text Block"
4. Customize the text and styling
5. Save and publish

## Customization Options

The text block supports:
- Text content
- Font size (12-48px)
- Text color
- Background color
- Text alignment (left, center, right)
- Padding and margins
- Border radius and width
- Text and box shadows

## API Endpoints

- `POST /api/settings` - Save text block settings
- `GET /api/auth` - Shopify authentication
- `POST /api/webhooks` - Handle Shopify webhooks

## Development

### Adding New Features

1. **Frontend**: Edit files in `web/frontend/src/`
2. **Backend**: Add API routes in `web/api/`
3. **Theme Extension**: Modify `extensions/q-biz-text-block/blocks/`

### Testing

```bash
# Run frontend tests
cd web/frontend
npm test

# Run backend tests
npm test
```

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Connect to Vercel
3. Set environment variables
4. Deploy

### Other Platforms

The app can be deployed to any Node.js hosting platform:
- Heroku
- Railway
- DigitalOcean App Platform
- AWS

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For support, please open an issue on GitHub or contact the development team.

## Changelog

### v1.0.0
- Initial release
- Basic text block functionality
- Theme extension
- Admin interface
- Customization options
