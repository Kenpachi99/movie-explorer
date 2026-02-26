"use client";

import Image from "next/image";
import { useFavorites } from "@/hooks/useFavorites";

interface FavoritesListProps {
  onMovieClick: (movie: { id: number; title: string; poster_path: string | null }) => void;
}

export default function FavoritesList({ onMovieClick }: FavoritesListProps) {
  const { favorites } = useFavorites();

  if (favorites.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <p>No favorites yet. Search for movies to get started.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {favorites.map((favorite) => (
        <div
          key={favorite.movieId}
          onClick={() => onMovieClick({ id: favorite.movieId, title: favorite.title, poster_path: favorite.posterPath })}
          className="bg-gray-800 rounded-lg p-4 flex gap-4 cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all"
        >
          <div className="flex-shrink-0">
            <div className="relative w-24 aspect-[2/3] bg-gray-700 rounded overflow-hidden">
              {favorite.posterPath ? (
                <Image
                  src={`https://image.tmdb.org/t/p/w300${favorite.posterPath}`}
                  alt={favorite.title}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-2 text-center text-xs text-gray-400">
                  {favorite.title}
                </div>
              )}
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg mb-2 truncate">
              {favorite.title}
            </h3>

            <div className="flex gap-1 mb-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={`text-xl ${
                    star <= favorite.rating ? "text-yellow-400" : "text-gray-600"
                  }`}
                >
                  ★
                </span>
              ))}
            </div>

            {favorite.note && (
              <p className="text-sm text-gray-300 line-clamp-2">
                {favorite.note}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
