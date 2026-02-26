export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
}

export interface MovieDetail extends Movie {
  runtime: number;
  genres: Array<{ id: number; name: string }>;
}

export interface Favorite {
  movieId: number;
  title: string;
  posterPath: string | null;
  rating: number;
  note: string;
  addedAt: string;
}
