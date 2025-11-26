import { NextRequest, NextResponse } from 'next/server';
import { openai } from '@/lib/openai';
import { LUMIERE_SYSTEM_PROMPT } from '@/lib/prompts';
import { CATALOG } from '@/lib/catalog';

export async function POST(req: NextRequest) {
  try {
    // Check if API key is configured
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OpenAI API key is not configured. Please add OPENAI_API_KEY to your .env.local file.' },
        { status: 500 }
      );
    }

    const { messages, context } = await req.json();

    // Build catalog context for the AI
    const catalogContext = `
## Available Catalog

Here are the pieces you can recommend. Use the exact IDs when recommending:

${CATALOG.map(p => `
- ID: ${p.id}
  Name: ${p.name}
  Category: ${p.category}
  Metal: ${p.metal}
  ${p.gemstone ? `Gemstone: ${p.gemstone}` : ''}
  Price: $${p.price}
  Occasions: ${p.occasion.join(', ')}
  Styles: ${p.style.join(', ')}
  Customizable: ${p.customizable ? 'Yes' : 'No'}
  Description: ${p.description}
`).join('\n')}
`;

    // Add shop-specific context if this is from the shop page
    const shopContext = context === 'shop' ? `
## Shop Page Context

You are helping a customer browse the traditional shop catalog. The customer can see all products on the page and can use filters. Your role is to:

1. **Help with filtering**: If they ask for something specific (e.g., "show me rings under $1000"), recommend products that match. You can also suggest filter criteria they might want to use.

2. **Product comparisons**: Help them compare different pieces, explain differences in style, materials, or price.

3. **Recommendations**: Based on their questions or preferences, recommend specific products from the catalog. Always use the [PRODUCTS] format when recommending.

4. **Natural language queries**: Interpret their requests and translate them into product recommendations. For example:
   - "I need something for a wedding" → recommend wedding-appropriate pieces
   - "What's good for everyday wear?" → recommend pieces with "everyday" in occasions
   - "Show me minimalist styles" → recommend pieces with "minimalist" in styles

5. **Product details**: Answer questions about specific products, their customization options, craft times, and what makes them special.

Remember: The customer is actively browsing, so be concise but helpful. When you recommend products, they will be highlighted on the page.
` : '';

    const systemPrompt = LUMIERE_SYSTEM_PROMPT + '\n\n' + catalogContext + (shopContext ? '\n\n' + shopContext : '');

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { 
          role: 'system', 
          content: systemPrompt
        },
        ...messages
      ],
      temperature: 0.7,
      max_tokens: 1000,
    });

    const assistantMessage = response.choices[0].message.content;

    // Extract product IDs if any were recommended
    let productIds: string[] = [];
    const productMatch = assistantMessage?.match(/\[PRODUCTS\]([\s\S]*?)\[\/PRODUCTS\]/);
    if (productMatch) {
      try {
        const parsed = JSON.parse(productMatch[1]);
        productIds = parsed.ids || [];
      } catch (e) {
        console.error('Failed to parse product IDs:', e);
      }
    }

    // Remove the product tags from the message shown to user
    const cleanMessage = assistantMessage?.replace(/\[PRODUCTS\][\s\S]*?\[\/PRODUCTS\]/, '').trim();

    return NextResponse.json({
      message: cleanMessage,
      productIds,
    });

  } catch (error) {
    console.error('Chat API error:', error);
    
    // Provide more specific error messages
    let errorMessage = 'Failed to process message';
    if (error instanceof Error) {
      if (error.message.includes('API key')) {
        errorMessage = 'OpenAI API key is invalid or missing. Please check your .env.local file.';
      } else if (error.message.includes('rate limit')) {
        errorMessage = 'Rate limit exceeded. Please try again in a moment.';
      } else {
        errorMessage = error.message;
      }
    }
    
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}

