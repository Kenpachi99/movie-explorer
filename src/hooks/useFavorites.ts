"use client";

import { useState, useEffect } from "react";
import { Favorite } from "@/types/movie";

const STORAGE_KEY = "movie-explorer-favorites";

export function useFavorites() {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        try {
          setFavorites(JSON.parse(stored));
        } catch (error) {
          console.error("Failed to parse favorites from localStorage", error);
        }
      }
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (isLoaded && typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    }
  }, [favorites, isLoaded]);

  const addFavorite = (favorite: Favorite) => {
    setFavorites((prev) => [...prev, favorite]);
  };

  const removeFavorite = (movieId: number) => {
    setFavorites((prev) => prev.filter((f) => f.movieId !== movieId));
  };

  const updateFavorite = (movieId: number, updates: Partial<Favorite>) => {
    setFavorites((prev) =>
      prev.map((f) => (f.movieId === movieId ? { ...f, ...updates } : f))
    );
  };

  const isFavorite = (movieId: number): boolean => {
    return favorites.some((f) => f.movieId === movieId);
  };

  const getFavorite = (movieId: number): Favorite | undefined => {
    return favorites.find((f) => f.movieId === movieId);
  };

  return {
    favorites,
    addFavorite,
    removeFavorite,
    updateFavorite,
    isFavorite,
    getFavorite,
    isLoaded,
  };
}
