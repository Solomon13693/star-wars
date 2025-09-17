import type { Character, Film, ApiResponse } from '../types';

const BASE_URL = 'https://swapi.py4e.com/api';

const extractIdFromUrl = (url: string): string => {
  const matches = url.match(/\/(\d+)\/$/);
  return matches ? matches[1] : '';
};

export const swapiService = {

  async getCharacters(page: number = 1): Promise<ApiResponse<Character>> {
    const response = await fetch(`${BASE_URL}/people/?page=${page}`);
    if (!response.ok) {
      throw new Error('Failed to fetch characters');
    }
    return response.json();
  },

  async searchCharacters(query: string, page: number = 1): Promise<ApiResponse<Character>> {
    const response = await fetch(`${BASE_URL}/people/?search=${encodeURIComponent(query)}&page=${page}`);
    if (!response.ok) {
      throw new Error('Failed to search characters');
    }
    return response.json();
  },


  async getCharacter(id: string): Promise<Character> {
    const response = await fetch(`${BASE_URL}/people/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch character');
    }
    return response.json();
  },


  async getFilm(filmUrl: string): Promise<Film> {
    const response = await fetch(filmUrl);
    if (!response.ok) {
      throw new Error('Failed to fetch film');
    }
    return response.json();
  },


  async getFilms(filmUrls: string[]): Promise<Film[]> {
    const promises = filmUrls.map(url => this.getFilm(url));
    return Promise.all(promises);
  },

  getCharacterId: (character: Character): string => {
    return extractIdFromUrl(character.url);
  }
};
