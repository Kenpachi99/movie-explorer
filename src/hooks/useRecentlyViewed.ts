"use client";

import { useState, useEffect } from "react";

export interface RecentMovie {
  id: number;
  title: string;
  poster_path: string | null;
}

const STORAGE_KEY = "movie-explorer-recent";
const MAX_RECENT = 10;

export function useRecentlyViewed() {
  const [recentMovies, setRecentMovies] = useState<RecentMovie[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        try {
          setRecentMovies(JSON.parse(stored));
        } catch (error) {
          console.error("Failed to parse recent movies from localStorage", error);
        }
      }
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (isLoaded && typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(recentMovies));
    }
  }, [recentMovies, isLoaded]);

  const addRecentMovie = (movie: RecentMovie) => {
    setRecentMovies((prev) => {
      const filtered = prev.filter((m) => m.id !== movie.id);
      const updated = [movie, ...filtered];
      return updated.slice(0, MAX_RECENT);
    });
  };

  return {
    recentMovies,
    addRecentMovie,
    isLoaded,
  };
}
