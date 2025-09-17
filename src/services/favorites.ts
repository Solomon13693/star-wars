import type { Character } from '../types';

const FAVORITES_KEY = 'starWarsFavorites';

export const favoritesService = {

  getFavorites(): Character[] {
    try {
      const stored = localStorage.getItem(FAVORITES_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error loading favorites:', error);
      return [];
    }
  },

  addFavorite(character: Character): void {
    try {
      const favorites = this.getFavorites();
      
      if (favorites.some(fav => fav.url === character.url)) {
        return;
      }

      favorites.push(character);
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));

    } catch (error) {
      console.error('Error adding favorite:', error);
    }
  },

  removeFavorite(characterUrl: string): void {
    try {
      const favorites = this.getFavorites();
      const updatedFavorites = favorites.filter(fav => fav.url !== characterUrl);
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));
    } catch (error) {
      console.error('Error removing favorite:', error);
    }
  },

  isFavorite(characterUrl: string): boolean {
    const favorites = this.getFavorites();
    return favorites.some(fav => fav.url === characterUrl);
  },

  clearFavorites(): void {
    localStorage.removeItem(FAVORITES_KEY);
  }
};
