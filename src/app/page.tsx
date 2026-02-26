"use client";

import { useState } from "react";
import Image from "next/image";
import SearchBar from "@/components/SearchBar";
import MovieCard from "@/components/MovieCard";
import MovieModal from "@/components/MovieModal";
import FavoritesList from "@/components/FavoritesList";
import Toast from "@/components/Toast";
import { Movie } from "@/types/movie";
import { useRecentlyViewed } from "@/hooks/useRecentlyViewed";

type Tab = "search" | "favorites";

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("search");
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const { recentMovies, addRecentMovie } = useRecentlyViewed();

  const showToast = (message: string) => {
    setToastMessage(message);
  };

  const handleMovieClick = (movie: { id: number; title: string; poster_path: string | null }) => {
    setSelectedMovieId(movie.id);
    addRecentMovie({
      id: movie.id,
      title: movie.title,
      poster_path: movie.poster_path,
    });
  };

  const handleSearch = async (query: string) => {
    if (!query) {
      setMovies([]);
      setHasSearched(false);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);
    setHasSearched(true);
    setSearchQuery(query);

    try {
      const response = await fetch(`/api/search?query=${encodeURIComponent(query)}`);
      if (!response.ok) {
        throw new Error("Failed to search");
      }
      const data = await response.json();
      setMovies(data.results || []);
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">Movie Explorer</h1>

        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setActiveTab("search")}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              activeTab === "search"
                ? "bg-blue-600 text-white"
                : "bg-gray-800 text-gray-400 hover:text-white"
            }`}
          >
            Search
          </button>
          <button
            onClick={() => setActiveTab("favorites")}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              activeTab === "favorites"
                ? "bg-blue-600 text-white"
                : "bg-gray-800 text-gray-400 hover:text-white"
            }`}
          >
            Favorites
          </button>
        </div>

        {activeTab === "search" && (
          <>
            <SearchBar onSearch={handleSearch} />

            {loading && (
              <p className="text-center text-gray-400 py-8">Searching...</p>
            )}

            {error && (
              <p className="text-center text-red-400 py-8">{error}</p>
            )}

            {!loading && !error && hasSearched && movies.length === 0 && (
              <p className="text-center text-gray-400 py-8">
                No movies found for &apos;{searchQuery}&apos;
              </p>
            )}

            {!loading && !error && movies.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {movies.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    onClick={() => handleMovieClick(movie)}
                  />
                ))}
              </div>
            )}

            {recentMovies.length > 0 && (
              <div className="mt-12">
                <h2 className="text-2xl font-bold mb-4">Recently Viewed</h2>
                <div className="flex gap-4 overflow-x-auto pb-4">
                  {recentMovies.map((movie) => (
                    <div
                      key={movie.id}
                      onClick={() => handleMovieClick(movie)}
                      className="flex-shrink-0 w-32 cursor-pointer hover:opacity-80 transition-opacity"
                    >
                      <div className="relative aspect-[2/3] bg-gray-700 rounded-lg overflow-hidden mb-2">
                        {movie.poster_path ? (
                          <Image
                            src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                            alt={movie.title}
                            fill
                            className="object-cover"
                            sizes="128px"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center p-2 text-center text-xs text-gray-400">
                            {movie.title}
                          </div>
                        )}
                      </div>
                      <p className="text-sm truncate">{movie.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {activeTab === "favorites" && (
          <FavoritesList onMovieClick={handleMovieClick} />
        )}

        {selectedMovieId && (
          <MovieModal
            movieId={selectedMovieId}
            onClose={() => setSelectedMovieId(null)}
            onToast={showToast}
          />
        )}

        {toastMessage && (
          <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
        )}
      </div>
    </main>
  );
}
