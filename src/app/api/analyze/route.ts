import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { Review, SentimentAnalysis, ApiResponse } from '@/types';

/**
 * API route to analyze sentiment of movie reviews using OpenAI
 * POST /api/analyze
 * Body: { reviews: Review[], movieTitle: string }
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { reviews, movieTitle } = body as { reviews: Review[]; movieTitle: string };

    if (!reviews || !Array.isArray(reviews) || reviews.length === 0) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Reviews array is required',
      }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      // Fallback to rule-based analysis if OpenAI is not configured
      console.log('OpenAI API key not configured, using fallback analysis');
      const fallbackAnalysis = performFallbackAnalysis(reviews, movieTitle);
      return NextResponse.json<ApiResponse<SentimentAnalysis>>({
        success: true,
        data: fallbackAnalysis,
      });
    }

    const openai = new OpenAI({ apiKey });

    // Prepare reviews text for analysis
    const reviewsText = reviews
      .map((r, i) => `Review ${i + 1} (Rating: ${r.rating || 'N/A'}/10): "${r.content}"`)
      .join('\n\n');

    const prompt = `Analyze the following movie reviews for "${movieTitle}" and provide:
1. A concise summary (2-3 sentences) of the overall audience sentiment
2. The overall sentiment classification (positive, mixed, or negative)
3. Key themes mentioned in the reviews (list 3-5 themes)
4. Confidence level of the analysis (0-100)

Reviews:
${reviewsText}

Respond in JSON format:
{
  "summary": "string",
  "sentiment": "positive" | "mixed" | "negative",
  "keyThemes": ["theme1", "theme2", ...],
  "confidence": number
}`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a film critic and sentiment analysis expert. Analyze movie reviews and provide structured insights. Always respond with valid JSON.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.3,
      max_tokens: 500,
    });

    const responseText = completion.choices[0]?.message?.content || '';
    
    // Parse the JSON response
    let analysis: SentimentAnalysis;
    try {
      // Extract JSON from the response (in case there's extra text)
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('No JSON found in response');
      }
      analysis = JSON.parse(jsonMatch[0]);
      
      // Validate the response structure
      if (!analysis.summary || !analysis.sentiment || !analysis.keyThemes) {
        throw new Error('Invalid response structure');
      }
    } catch (parseError) {
      console.error('Failed to parse OpenAI response:', parseError);
      // Fall back to rule-based analysis
      analysis = performFallbackAnalysis(reviews, movieTitle);
    }

    return NextResponse.json<ApiResponse<SentimentAnalysis>>({
      success: true,
      data: analysis,
    });

  } catch (error) {
    console.error('Error analyzing sentiment:', error);
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to analyze sentiment',
    }, { status: 500 });
  }
}

/**
 * Fallback sentiment analysis using rule-based approach
 * Used when OpenAI API is not available
 */
function performFallbackAnalysis(reviews: Review[], movieTitle: string): SentimentAnalysis {
  // Calculate average rating
  const ratingsWithValues = reviews.filter(r => r.rating !== undefined);
  const avgRating = ratingsWithValues.length > 0
    ? ratingsWithValues.reduce((sum, r) => sum + (r.rating || 0), 0) / ratingsWithValues.length
    : 5;

  // Analyze text content for sentiment keywords
  const allText = reviews.map(r => r.content.toLowerCase()).join(' ');
  
  const positiveKeywords = [
    'masterpiece', 'excellent', 'amazing', 'brilliant', 'outstanding', 'incredible',
    'fantastic', 'wonderful', 'superb', 'perfect', 'love', 'best', 'great', 'highly recommend'
  ];
  
  const negativeKeywords = [
    'disappointed', 'terrible', 'awful', 'boring', 'waste', 'poor', 'bad',
    'worst', 'hate', 'avoid', 'confusing', 'slow', 'forgettable', 'disappointing'
  ];

  const positiveCount = positiveKeywords.filter(k => allText.includes(k)).length;
  const negativeCount = negativeKeywords.filter(k => allText.includes(k)).length;

  // Determine sentiment based on rating and keyword analysis
  let sentiment: 'positive' | 'mixed' | 'negative';
  let summary: string;

  if (avgRating >= 7.5 && positiveCount > negativeCount * 2) {
    sentiment = 'positive';
    summary = `Audiences have responded very positively to "${movieTitle}". Reviews highlight exceptional performances, compelling storytelling, and high production values. Most viewers consider it a must-watch film.`;
  } else if (avgRating <= 4.5 || negativeCount > positiveCount * 2) {
    sentiment = 'negative';
    summary = `"${movieTitle}" has received a lukewarm to negative reception from audiences. Common criticisms include pacing issues, underdeveloped characters, or failure to meet expectations. Many viewers have expressed disappointment.`;
  } else {
    sentiment = 'mixed';
    summary = `Audience reactions to "${movieTitle}" are mixed. While some viewers praise certain aspects like visuals or performances, others find issues with the pacing or story. It's a film that may appeal to specific tastes.`;
  }

  // Extract common themes
  const themePatterns = [
    { pattern: /performance|acting|cast|actor|actress/i, theme: 'Acting performances' },
    { pattern: /story|plot|narrative|script|writing/i, theme: 'Storytelling' },
    { pattern: /visual|cinematograph|shot|scene|beautiful/i, theme: 'Cinematography' },
    { pattern: /action|thriller|exciting|edge of.*seat/i, theme: 'Action sequences' },
    { pattern: /emotion|emotional|feel|heart|touching/i, theme: 'Emotional impact' },
    { pattern: /pace|pacing|slow|fast|drag/i, theme: 'Pacing' },
    { pattern: /music|soundtrack|score|sound/i, theme: 'Music & Sound' },
    { pattern: /direct|direction|filmmaker/i, theme: 'Direction' },
  ];

  const keyThemes = themePatterns
    .filter(({ pattern }) => pattern.test(allText))
    .map(({ theme }) => theme)
    .slice(0, 5);

  // Ensure we have at least 3 themes
  const defaultThemes = ['Story Quality', 'Acting', 'Entertainment Value', 'Production Quality'];
  while (keyThemes.length < 3) {
    const nextTheme = defaultThemes.find(t => !keyThemes.includes(t));
    if (nextTheme) keyThemes.push(nextTheme);
  }

  // Calculate confidence based on number of reviews and consistency
  const reviewCount = reviews.length;
  const confidence = Math.min(85, 50 + reviewCount * 5);

  return {
    summary,
    sentiment,
    keyThemes,
    confidence,
  };
}
