import { NextRequest, NextResponse } from 'next/server';
import { MovieDetails, ApiResponse } from '@/types';

/**
 * API route to fetch movie details from OMDB API
 * GET /api/movie?id=tt0133093
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const imdbId = searchParams.get('id');

    // Validate IMDb ID format
    if (!imdbId) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'IMDb ID is required',
      }, { status: 400 });
    }

    // IMDb IDs follow format: tt followed by 7-8 digits
    const imdbIdRegex = /^tt\d{7,8}$/;
    if (!imdbIdRegex.test(imdbId)) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'Invalid IMDb ID format. Expected format: tt followed by 7-8 digits (e.g., tt0133093)',
      }, { status: 400 });
    }

    const apiKey = process.env.OMDB_API_KEY;
    
    if (!apiKey) {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: 'OMDB API key not configured',
      }, { status: 500 });
    }

    // Fetch movie details from OMDB API
    const response = await fetch(
      `https://www.omdbapi.com/?i=${imdbId}&apikey=${apiKey}&plot=full`,
      { next: { revalidate: 3600 } } // Cache for 1 hour
    );

    if (!response.ok) {
      throw new Error(`OMDB API error: ${response.status}`);
    }

    const data: MovieDetails = await response.json();

    // Check for API errors (OMDB returns 200 even for errors)
    if (data.Response === 'False') {
      return NextResponse.json<ApiResponse<null>>({
        success: false,
        error: data.Error || 'Movie not found',
      }, { status: 404 });
    }

    return NextResponse.json<ApiResponse<MovieDetails>>({
      success: true,
      data,
    });

  } catch (error) {
    console.error('Error fetching movie details:', error);
    return NextResponse.json<ApiResponse<null>>({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to fetch movie details',
    }, { status: 500 });
  }
}
