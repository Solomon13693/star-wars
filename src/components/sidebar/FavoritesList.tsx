import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { favoritesService } from '../../services';
import type { FavoriteCharacter } from '../../types';
import { HeartIcon, XMarkIcon } from '@heroicons/react/24/solid';
import toast from 'react-hot-toast';

interface FavoritesListProps {
  onFavoriteRemoved?: () => void;
}

const FavoritesList: React.FC<FavoritesListProps> = ({ onFavoriteRemoved }) => {
  const [favorites, setFavorites] = useState<FavoriteCharacter[]>([]);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = () => {
    try {
      const favoriteList = favoritesService.getFavorites();
      const mappedFavorites: FavoriteCharacter[] = favoriteList.map((fav: any) => ({
        ...fav,
        id: fav.id ?? fav.url ?? '', 
        addedAt: fav.addedAt ?? new Date().toISOString(),
      }));
      setFavorites(mappedFavorites);
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
  };

  const handleRemoveFavorite = (characterId: string, characterName: string) => {
    try {
      favoritesService.removeFavorite(characterId);
      setFavorites(prev => prev.filter(fav => fav.id !== characterId));
      toast.success(`${characterName} removed from favorites`);
      onFavoriteRemoved?.();
    } catch (error) {
      console.error('Error removing favorite:', error);
      toast.error('Failed to remove favorite');
    }
  };

  if (favorites.length === 0) {
    return (
      <div className="px-3 py-4">
        <p className="text-sm text-gray-500 text-center">No favorites yet</p>
      </div>
    );
  }

  return (
    <div className="px-3 py-4">
      <h3 className="text-sm font-medium text-gray-700 mb-3">Favorites</h3>
      <div className="space-y-2">
        {favorites.slice(0, 5).map((favorite) => (
          <div
            key={favorite.id}
            className="flex items-center justify-between group hover:bg-gray-50 rounded-md p-2 transition-colors"
          >
            <Link
              to={`/${favorite.id}`}
              className="flex items-center space-x-2 flex-1 min-w-0"
            >
              <HeartIcon className="w-4 h-4 text-red-500 flex-shrink-0" />
              <span className="text-sm text-gray-700 truncate">
                {favorite.name}
              </span>
            </Link>
            <button
              onClick={() => handleRemoveFavorite(favorite.id, favorite.name)}
              className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-600 transition-all"
              title="Remove from favorites"
            >
              <XMarkIcon className="w-3 h-3" />
            </button>
          </div>
        ))}
        {favorites.length > 5 && (
          <Link
            to="/favourites"
            className="block text-center text-xs text-blue-600 hover:text-blue-800 py-2"
          >
            View all {favorites.length} favorites
          </Link>
        )}
      </div>
    </div>
  );
};

export default FavoritesList;
