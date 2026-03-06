// Movie data types and interfaces

export interface MovieDetails {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  Ratings: Rating[];
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  imdbID: string;
  Type: string;
  DVD?: string;
  BoxOffice?: string;
  Production?: string;
  Website?: string;
  Response: string;
  Error?: string;
}

export interface Rating {
  Source: string;
  Value: string;
}

export interface Review {
  author: string;
  content: string;
  rating?: number;
  date?: string;
}

export interface SentimentAnalysis {
  summary: string;
  sentiment: 'positive' | 'mixed' | 'negative';
  keyThemes: string[];
  confidence: number;
}

export interface MovieInsight {
  movie: MovieDetails;
  reviews: Review[];
  sentimentAnalysis: SentimentAnalysis;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
