"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { MovieDetail } from "@/types/movie";
import FavoritePanel from "./FavoritePanel";

interface MovieModalProps {
  movieId: number;
  onClose: () => void;
  onToast?: (message: string) => void;
}

export default function MovieModal({ movieId, onClose, onToast }: MovieModalProps) {
  const [movie, setMovie] = useState<MovieDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMovie = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`/api/movie/${movieId}`);
        if (!response.ok) {
          throw new Error("Failed to fetch movie details");
        }
        const data = await response.json();
        setMovie(data);
      } catch (err) {
        setError("Failed to load movie details");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [movieId]);

  const formatRuntime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 overflow-y-auto"
    >
      <div className="bg-gray-800 rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto my-8">
        <div className="sticky top-0 bg-gray-800 border-b border-gray-700 p-4 flex justify-between items-center z-10">
          <h2 className="text-xl font-bold">Movie Details</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-2xl leading-none"
          >
            ×
          </button>
        </div>

        <div className="p-6">
          {loading && <p className="text-center py-8">Loading...</p>}

          {error && (
            <p className="text-center py-8 text-red-400">
              Something went wrong. Please try again.
            </p>
          )}

          {movie && (
            <>
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  <div className="relative w-full md:w-64 aspect-[2/3] bg-gray-700 rounded-lg overflow-hidden">
                    {movie.poster_path ? (
                      <Image
                        src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                        alt={movie.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 256px"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-4 text-center text-gray-400">
                        {movie.title}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex-1">
                  <h1 className="text-3xl font-bold mb-2">{movie.title}</h1>

                  <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-4">
                    {movie.release_date && (
                      <span>{new Date(movie.release_date).getFullYear()}</span>
                    )}
                    {movie.runtime > 0 && (
                      <span>{formatRuntime(movie.runtime)}</span>
                    )}
                    {movie.vote_average > 0 && (
                      <span>⭐ {movie.vote_average.toFixed(1)}/10</span>
                    )}
                  </div>

                  {movie.genres && movie.genres.length > 0 && (
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-2">
                        {movie.genres.map((genre) => (
                          <span
                            key={genre.id}
                            className="px-3 py-1 bg-gray-700 rounded-full text-sm"
                          >
                            {genre.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <h3 className="text-lg font-semibold mb-2">Overview</h3>
                    <p className="text-gray-300 leading-relaxed">
                      {movie.overview || "No overview available."}
                    </p>
                  </div>
                </div>
              </div>

              <FavoritePanel movie={movie} onToast={onToast} />

              <div className="mt-6 pt-6 border-t border-gray-700">
                <button
                  onClick={onClose}
                  className="w-full py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors font-medium"
                >
                  Done
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
