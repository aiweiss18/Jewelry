# Lumière - Your Personal AI Jeweler

A futuristic, conversational AI jewelry shopping experience. Instead of browsing a catalog, customers talk to a personal AI jeweler who guides them through discovery, recommendation, and custom design.

## Features

- 🤖 **AI-Powered Conversations**: Natural, warm conversations with a personal jeweler AI
- 💎 **Product Recommendations**: Intelligent product suggestions based on conversation context
- 🎨 **Beautiful UI**: Dark, elegant design with gold accents
- ✨ **Smooth Animations**: Polished transitions and interactions using Framer Motion
- 🛍️ **Product Catalog**: 20+ curated jewelry pieces across rings, necklaces, earrings, and bracelets
- 🎯 **Custom Design**: AI can suggest custom pieces based on customer needs

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **AI**: OpenAI API (GPT-4o)
- **Animations**: Framer Motion
- **TypeScript**: Full type safety

## Getting Started

### Prerequisites

- Node.js 18+ installed
- OpenAI API key

### Installation

1. Clone or navigate to the project directory:
```bash
cd lumiere
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```bash
OPENAI_API_KEY=your_openai_api_key_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
lumiere/
├── app/
│   ├── api/chat/          # Chat API route
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Main page
│   └── globals.css        # Global styles
├── components/
│   ├── Chat/              # Chat interface components
│   ├── Products/          # Product display components
│   ├── Layout/            # Layout components
│   └── UI/                # Reusable UI components
├── lib/
│   ├── catalog.ts         # Product catalog
│   ├── prompts.ts         # AI system prompts
│   └── openai.ts          # OpenAI client
└── types/
    └── index.ts           # TypeScript type definitions
```

## Usage

1. **Welcome Screen**: Start by clicking "Begin Your Experience"
2. **Chat**: Have a natural conversation with Lumière about what you're looking for
3. **Product Recommendations**: When Lumière suggests products, they'll appear in the side panel
4. **Product Details**: Click any product to see full details and customization options
5. **Ask About Products**: Use "Ask About This Piece" to continue the conversation about a specific product

## Customization

### Adding Products

Edit `lib/catalog.ts` to add or modify products in the catalog.

### Modifying AI Behavior

Edit `lib/prompts.ts` to adjust the AI's personality and behavior.

### Styling

The design system is configured in `app/globals.css` using CSS custom properties. Colors can be adjusted there.

## Environment Variables

- `OPENAI_API_KEY`: Your OpenAI API key (required)

## Deployment

This project can be deployed to Vercel:

1. Push your code to GitHub
2. Import the project in Vercel
3. Add your `OPENAI_API_KEY` as an environment variable
4. Deploy!

## Notes

- This is a prototype for demonstration purposes
- Product images use placeholder gradients (replace with actual images in production)
- The AI uses GPT-4o for natural conversations
- All product data is stored in the catalog file

## License

Private project - All rights reserved
