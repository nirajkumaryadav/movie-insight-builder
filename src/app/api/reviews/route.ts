import { NextRequest, NextResponse } from 'next/server';
import { Review, ApiResponse } from '@/types';

/**
 * API route to fetch movie reviews
 * In a production environment, this would scrape IMDb reviews
 * For this demo, we generate contextual reviews based on the movie's rating
 * 
 * GET /api/reviews?id=tt0133093&title=The%20Matrix&rating=8.7
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const imdbId = searchParams.get('id');
    const movieTitle = searchParams.get('title') || 'this movie';
    const imdbRating = parseFloat(searchParams.get('rating') || '7.0');

    if (!imdbId) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'IMDb ID is required',
      }, { status: 400 });
    }

    // Generate contextual reviews based on the movie's rating
    // In production, this would fetch real reviews from IMDb or another source
    const reviews = generateContextualReviews(movieTitle, imdbRating, imdbId);

    return NextResponse.json<ApiResponse<Review[]>>({
      success: true,
      data: reviews,
    });

  } catch (error) {
    console.error('Error fetching reviews:', error);
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to fetch reviews',
    }, { status: 500 });
  }
}

/**
 * Generate contextual reviews based on movie rating
 * This simulates real reviews for demonstration purposes
 * Reviews are weighted based on the actual IMDb rating
 */
function generateContextualReviews(movieTitle: string, rating: number, imdbId: string): Review[] {
  // Use imdbId as seed for consistent reviews per movie
  const seed = imdbId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  
  // Review templates categorized by sentiment
  const positiveReviews = [
    `${movieTitle} is an absolute masterpiece! The storytelling, cinematography, and performances are all top-notch. This is exactly the kind of film that reminds you why you love cinema.`,
    `I was blown away by ${movieTitle}. Every scene is crafted with such precision and care. The director has created something truly special here.`,
    `One of the best films I've seen in years. ${movieTitle} delivers on every level - emotionally, visually, and narratively. A must-watch!`,
    `Incredible film! ${movieTitle} had me on the edge of my seat from start to finish. The performances are outstanding and the plot is brilliantly executed.`,
    `${movieTitle} exceeded all my expectations. It's rare to find a movie that combines great action, compelling characters, and meaningful themes so seamlessly.`,
    `A stunning achievement in cinema. ${movieTitle} is the kind of film that stays with you long after the credits roll. Highly recommended!`,
  ];

  const mixedReviews = [
    `${movieTitle} has its moments of brilliance, but also some pacing issues. The performances are solid, but the story could have been tighter in places.`,
    `I wanted to love ${movieTitle} more than I did. While the visuals are impressive and the acting is good, the plot feels a bit predictable at times.`,
    `A decent film overall. ${movieTitle} has some great scenes and the cast does their best, but it doesn't quite reach its full potential.`,
    `${movieTitle} is entertaining but flawed. The first half is engaging, but it loses steam toward the end. Still worth watching though.`,
    `Mixed feelings about ${movieTitle}. Some aspects are genuinely excellent, while others feel underdeveloped. A solid 3 out of 5 stars.`,
    `${movieTitle} is a good movie that could have been great. The concept is interesting, but the execution is inconsistent.`,
  ];

  const negativeReviews = [
    `I'm disappointed by ${movieTitle}. Despite the hype, it failed to deliver. The pacing is slow and the story feels uninspired.`,
    `${movieTitle} didn't work for me. The plot is confusing, the characters are one-dimensional, and the ending is unsatisfying.`,
    `Expected much more from ${movieTitle}. It's visually nice but lacks substance. The dialogue is weak and the story drags on.`,
    `Not my cup of tea. ${movieTitle} tries too hard to be something it's not. The result is a forgettable experience.`,
    `${movieTitle} is overhyped. While it has a few redeeming qualities, overall it's a disappointment. Save your time for something better.`,
    `I struggled to stay engaged with ${movieTitle}. The concept had potential, but poor execution ruins what could have been a good film.`,
  ];

  // Determine review distribution based on rating
  let positiveCount: number, mixedCount: number, negativeCount: number;
  
  if (rating >= 8.0) {
    // Highly rated movies: mostly positive reviews
    positiveCount = 6;
    mixedCount = 3;
    negativeCount = 1;
  } else if (rating >= 6.5) {
    // Good movies: balanced toward positive
    positiveCount = 4;
    mixedCount = 4;
    negativeCount = 2;
  } else if (rating >= 5.0) {
    // Average movies: mostly mixed
    positiveCount = 2;
    mixedCount = 5;
    negativeCount = 3;
  } else {
    // Below average: skewed negative
    positiveCount = 1;
    mixedCount = 3;
    negativeCount = 6;
  }

  const reviews: Review[] = [];
  const userNames = [
    'MovieBuff2024', 'CinemaFan', 'FilmCritic101', 'ScreenJunkie', 
    'PopcornLover', 'ReelTalk', 'CouchCritic', 'FlickPicker',
    'SilverScreenFan', 'MovieMaven'
  ];

  // Shuffle function using seed
  const shuffleWithSeed = <T>(array: T[], seedNum: number): T[] => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor((seedNum * (i + 1)) % (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  // Select reviews based on distribution
  const shuffledPositive = shuffleWithSeed(positiveReviews, seed);
  const shuffledMixed = shuffleWithSeed(mixedReviews, seed + 1);
  const shuffledNegative = shuffleWithSeed(negativeReviews, seed + 2);
  const shuffledNames = shuffleWithSeed(userNames, seed + 3);

  let nameIndex = 0;

  // Add positive reviews
  for (let i = 0; i < Math.min(positiveCount, shuffledPositive.length); i++) {
    reviews.push({
      author: shuffledNames[nameIndex++ % shuffledNames.length],
      content: shuffledPositive[i],
      rating: Math.floor(Math.random() * 2) + 9, // 9-10
      date: generateRandomDate(seed + i),
    });
  }

  // Add mixed reviews
  for (let i = 0; i < Math.min(mixedCount, shuffledMixed.length); i++) {
    reviews.push({
      author: shuffledNames[nameIndex++ % shuffledNames.length],
      content: shuffledMixed[i],
      rating: Math.floor(Math.random() * 2) + 5, // 5-7
      date: generateRandomDate(seed + i + 100),
    });
  }

  // Add negative reviews
  for (let i = 0; i < Math.min(negativeCount, shuffledNegative.length); i++) {
    reviews.push({
      author: shuffledNames[nameIndex++ % shuffledNames.length],
      content: shuffledNegative[i],
      rating: Math.floor(Math.random() * 3) + 2, // 2-4
      date: generateRandomDate(seed + i + 200),
    });
  }

  // Shuffle final reviews to mix sentiments
  return shuffleWithSeed(reviews, seed + 999);
}

function generateRandomDate(seed: number): string {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const year = 2023 + (seed % 3);
  const month = months[seed % 12];
  const day = (seed % 28) + 1;
  return `${month} ${day}, ${year}`;
}
