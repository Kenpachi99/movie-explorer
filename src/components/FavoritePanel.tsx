"use client";

import { useFavorites } from "@/hooks/useFavorites";
import { MovieDetail } from "@/types/movie";

interface FavoritePanelProps {
  movie: MovieDetail;
  onToast?: (message: string) => void;
}

export default function FavoritePanel({ movie, onToast }: FavoritePanelProps) {
  const {
    isFavorite,
    getFavorite,
    addFavorite,
    removeFavorite,
    updateFavorite,
  } = useFavorites();

  const favorited = isFavorite(movie.id);
  const favorite = getFavorite(movie.id);

  const handleAddFavorite = () => {
    addFavorite({
      movieId: movie.id,
      title: movie.title,
      posterPath: movie.poster_path,
      rating: 3,
      note: "",
      addedAt: new Date().toISOString(),
    });
    onToast?.("Added to favorites!");
  };

  const handleRemoveFavorite = () => {
    removeFavorite(movie.id);
    onToast?.("Removed from favorites!");
  };

  const handleRatingChange = (rating: number) => {
    updateFavorite(movie.id, { rating });
    onToast?.("Rating saved!");
  };

  const handleNoteChange = (note: string) => {
    updateFavorite(movie.id, { note });
    onToast?.("Note saved!");
  };

  if (!favorited) {
    return (
      <div className="mt-6 pt-6 border-t border-gray-700">
        <button
          onClick={handleAddFavorite}
          className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Add to Favorites
        </button>
      </div>
    );
  }

  return (
    <div className="mt-6 pt-6 border-t border-gray-700">
      <h3 className="text-lg font-semibold mb-4">Your Favorite</h3>

      <div className="mb-4">
        <label className="block text-sm text-gray-400 mb-2">Rating</label>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => handleRatingChange(star)}
              className={`text-3xl transition-colors ${
                star <= (favorite?.rating || 0)
                  ? "text-yellow-400"
                  : "text-gray-600"
              } hover:text-yellow-300`}
            >
              ★
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm text-gray-400 mb-2">Notes</label>
        <textarea
          value={favorite?.note || ""}
          onChange={(e) => handleNoteChange(e.target.value)}
          placeholder="Add your thoughts about this movie..."
          className="w-full px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 transition-colors resize-none"
          rows={4}
        />
      </div>

      <button
        onClick={handleRemoveFavorite}
        className="w-full py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
      >
        Remove from Favorites
      </button>
    </div>
  );
}
