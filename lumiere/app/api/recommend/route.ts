import { NextRequest, NextResponse } from 'next/server';
import { openai } from '@/lib/openai';
import { CATALOG } from '@/lib/catalog';

export async function POST(req: NextRequest) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OpenAI API key is not configured' },
        { status: 500 }
      );
    }

    const { recipient, occasion, style, budget } = await req.json();
    
    const prompt = `You are a luxury jewelry expert. Based on the following customer preferences, select the 3 best products from the catalog and provide a brief, elegant narration for each.

Customer preferences:
- Shopping for: ${recipient || 'not specified'}
- Occasion: ${occasion || 'not specified'}
- Style preferences: ${style?.join(', ') || 'not specified'}
- Budget: ${budget?.min ? `$${budget.min} - $${budget.max}` : 'Flexible'}

Available catalog:
${CATALOG.map(p => `
ID: ${p.id}
Name: ${p.name}
Category: ${p.category}
Price: $${p.price}
Style: ${p.style.join(', ')}
Occasions: ${p.occasion.join(', ')}
Description: ${p.description}
`).join('\n')}

Respond in JSON format:
{
  "recommendations": [
    {
      "productId": "product-id",
      "narration": "A brief, warm, personal sentence about why this piece fits."
    }
  ]
}`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
      temperature: 0.7,
    });

    const result = JSON.parse(response.choices[0].message.content || '{}');
    
    // Attach full product data
    const products = (result.recommendations || []).map((rec: any) => {
      const product = CATALOG.find(p => p.id === rec.productId);
      if (product) {
        return {
          ...product,
          narration: rec.narration || product.story,
        };
      }
      return null;
    }).filter(Boolean);

    return NextResponse.json({ products });

  } catch (error) {
    console.error('Recommendation API error:', error);
    return NextResponse.json(
      { error: 'Failed to get recommendations' },
      { status: 500 }
    );
  }
}

