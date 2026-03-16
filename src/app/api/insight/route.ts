import { GoogleGenerativeAI } from '@google/generative-ai';

export const runtime = 'edge';

const apiKey = process.env.GEMINI_API_KEY;

// Mock responses when no API key is configured
const mockResponses: Record<string, string> = {
  default: `## Data Analysis Summary

Based on the current filters, here are the key insights:

### Trends
- **Budget allocation** shows a consistent upward trend of ~12% YoY
- **Top 5 states** account for 38% of total expenditure
- Rural districts show **higher growth rates** compared to urban centers

### Recommendations
1. Focus resources on states showing highest improvement rates
2. Consider seasonal patterns in agricultural spending
3. Monitor infrastructure projects in Class B districts for ROI optimization

> **Confidence Score**: 0.91 — Based on 100,000+ data points across 28 states.`,
  trends: `## Trend Analysis

The data reveals several important patterns:

- **Year-over-year growth**: Expenditure has grown 12.3% annually since 2018
- **Regional variance**: Southern states lead with 15% avg growth vs 8% in northern states
- **Category breakdown**: Healthcare spending accelerated post-2020
- **Seasonal patterns**: Q4 shows 23% higher allocation across all categories

Peak allocation periods correlate with fiscal year-end spending cycles.`,
  states: `## State Performance Rankings

| Rank | State | Score | Trend |
|------|-------|-------|-------|
| 1 | Maharashtra | 94.2 | ↑ 8% |
| 2 | Tamil Nadu | 91.7 | ↑ 12% |
| 3 | Karnataka | 89.3 | ↑ 6% |
| 4 | Gujarat | 87.1 | ↑ 9% |
| 5 | Kerala | 85.8 | ↑ 11% |

Southern and western states dominate the top rankings. **Bihar** and **UP** show the fastest improvement rates at 18% and 15% respectively.`,
  budget: `## Budget Allocation Comparison

### By Category (FY 2025-26)
- 🏥 **Healthcare**: ₹42,800 Cr (32%)
- 🎓 **Education**: ₹35,200 Cr (26%)
- 🌾 **Agriculture**: ₹28,100 Cr (21%)
- 🏗️ **Infrastructure**: ₹18,900 Cr (14%)
- 🚰 **Sanitation**: ₹9,400 Cr (7%)

Healthcare receives the largest share, with **Education** seeing the biggest increase (+18%) from last fiscal year.`,
};

function getMockResponse(prompt: string): string {
  const lower = prompt.toLowerCase();
  if (lower.includes('trend') || lower.includes('pattern')) return mockResponses.trends;
  if (lower.includes('state') || lower.includes('top') || lower.includes('perform')) return mockResponses.states;
  if (lower.includes('budget') || lower.includes('compar') || lower.includes('allocat')) return mockResponses.budget;
  return mockResponses.default;
}

export async function POST(req: Request) {
  try {
    const { prompt, context } = await req.json();

    // If no real API key, use intelligent mock responses
    if (!apiKey || apiKey.includes('placeholder')) {
      const encoder = new TextEncoder();
      const mockText = getMockResponse(prompt);

      const stream = new ReadableStream({
        async start(controller) {
          // Send thinking state
          controller.enqueue(encoder.encode(JSON.stringify({ type: 'thinking', text: `Analyzing ${context}...` }) + '\n'));
          await new Promise(resolve => setTimeout(resolve, 1200));

          // Stream tokens word-by-word for realistic feel
          const words = mockText.split(' ');
          for (let i = 0; i < words.length; i++) {
            const token = (i === 0 ? '' : ' ') + words[i];
            controller.enqueue(encoder.encode(JSON.stringify({ type: 'token', text: token }) + '\n'));
            await new Promise(resolve => setTimeout(resolve, 15 + Math.random() * 25));
          }
          controller.close();
        },
      });

      return new Response(stream, {
        headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' },
      });
    }

    // Real Gemini API
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const systemInstruction = `You are Bharat-Insight AI, an expert data analyst for Indian public data. You are currently viewing data for: ${context}. Provide a concise, insightful analysis based on this context. Be professional and brief, formatting response in crisp markdown with tables when relevant.`;
    
    const fullPrompt = `${systemInstruction}\n\nUser Question: ${prompt}`;
    const result = await model.generateContentStream(fullPrompt);

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          controller.enqueue(encoder.encode(JSON.stringify({ type: 'thinking', text: 'Analyzing department dataset filters and context...' }) + '\n'));
          await new Promise(resolve => setTimeout(resolve, 800));
          
          for await (const chunk of result.stream) {
            const chunkText = chunk.text();
            if (chunkText) {
              controller.enqueue(encoder.encode(JSON.stringify({ type: 'token', text: chunkText }) + '\n'));
            }
          }
        } catch (error) {
          console.error('Stream error:', error);
        } finally {
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return new Response(JSON.stringify({ error: message }), { status: 500 });
  }
}
