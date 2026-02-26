"use client";

import Image from "next/image";
import { Movie } from "@/types/movie";

interface MovieCardProps {
  movie: Movie;
  onClick: () => void;
}

export default function MovieCard({ movie, onClick }: MovieCardProps) {
  const year = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "N/A";

  const truncatedOverview =
    movie.overview.length > 100
      ? movie.overview.substring(0, 100) + "..."
      : movie.overview;

  return (
    <div
      onClick={onClick}
      className="bg-gray-800 rounded-lg overflow-hidden cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all"
    >
      <div className="relative aspect-[2/3] bg-gray-700">
        {movie.poster_path ? (
          <Image
            src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
            alt={movie.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-4 text-center text-gray-400">
            {movie.title}
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-1 line-clamp-1">
          {movie.title}
        </h3>
        <p className="text-sm text-gray-400 mb-2">{year}</p>
        <p className="text-sm text-gray-300 line-clamp-2">
          {truncatedOverview || "No overview available."}
        </p>
      </div>
    </div>
  );
}
