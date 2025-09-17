import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { swapiService, favoritesService } from '../services';
import type { Character, Film } from '../types';
import { HeartIcon, ArrowLeftIcon } from '@heroicons/react/24/solid';
import toast from 'react-hot-toast';
import { Button } from '../components';

const CharacterDetails = () => {

  const { id } = useParams(); 
  const [character, setCharacter] = useState<Character | null>(null);
  const [films, setFilms] = useState<Film[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    if (id) {
      fetchCharacterDetails(id);
    }
  }, [id]);

  const fetchCharacterDetails = async (characterId: string) => {
    try {
      setLoading(true);

      const characterData = await swapiService.getCharacter(characterId);
      setCharacter(characterData);

      setIsFavorite(favoritesService.isFavorite(characterData.url));

      if (characterData.films?.length) {
        const filmsData = await swapiService.getFilms(characterData.films);
        setFilms(filmsData);
      }
    } catch (err) {
      toast.error('Failed to load character details');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleFavorite = () => {
    if (!character) return;

    if (isFavorite) {
      favoritesService.removeFavorite(character.url);
      setIsFavorite(false);
      toast.success(`${character.name} removed from favorites`);
    } else {
      favoritesService.addFavorite(character);
      setIsFavorite(true);
      toast.success(`${character.name} added to favorites`);
    }

    // FAVORITE EVENT WHEN THERE IS A CHNAGE
    window.dispatchEvent(new CustomEvent('favoritesChanged'));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!character) {
    return (
      <div className="flex flex-col items-center h-[80vh] justify-center space-y-2 text-center py-12">

        <h3 className="text-lg font-semibold text-gray-900">No Characters Found</h3>

        <Link to="/">
          <Button color='primary' size='lg' className='px-12 rounded-full'>
            Browse All Characters
          </Button>
        </Link>

      </div>
    );
  }

  return (
    <div>

      <div className="mb-6">
        <Link to="/" className="text-sm font-medium inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
          <ArrowLeftIcon className="w-4 h-4 mr-2" />
          Back to Characters
        </Link>
      </div>

      <div className="bg-white rounded-lg p-8 mb-8">

        <div className="flex justify-between items-start mb-6">

          <div>
            <h1 className="text-xl font-bold text-gray-900 mb-0.5">{character.name}</h1>
            <p className="text-xs text-gray-500">Character Details</p>
          </div>

          <button
            onClick={handleToggleFavorite}
            className={`flex items-center space-x-2 px-3 cursor-pointer py-2 rounded-lg border transition-colors text-xs ${isFavorite
              ? 'border-red-300 bg-red-50 hover:bg-red-100'
              : 'border-gray-300 hover:bg-gray-50'
              }`}>
            <HeartIcon
              className={`w-5 h-5 ${isFavorite ? 'text-red-500' : 'text-gray-500'}`}
            />
            <span className={isFavorite ? 'text-red-500' : 'text-gray-500'}>
              {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
            </span>
          </button>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">

          <div className="space-y-4">
            <h3 className="font-medium text-gray-500 uppercase tracking-wide">
              Physical Attributes
            </h3>
            <div className="mt-2 space-y-2 text-[13px]">
              <p><span className="font-medium">Height:</span> {character.height} cm</p>
              <p><span className="font-medium">Mass:</span> {character.mass} kg</p>
              <p><span className="font-medium">Hair Color:</span> {character.hair_color}</p>
              <p><span className="font-medium">Skin Color:</span> {character.skin_color}</p>
              <p><span className="font-medium">Eye Color:</span> {character.eye_color}</p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
              Personal Information
            </h3>
            <div className="mt-2 space-y-2 text-[13px]">
              <p><span className="font-medium">Birth Year:</span> {character.birth_year}</p>
              <p><span className="font-medium">Gender:</span> {character.gender}</p>
              <p><span className="font-medium">Homeworld:</span> {character.homeworld}</p>
            </div>
          </div>

        </div>

      </div>

      {films.length > 0 && (
        <div className="bg-white rounded-lg  p-8">

          <h2 className="text-lg font-bold text-gray-900 mb-6">Films</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {films.map((film, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-5 space-y-5">

                <h3 className="text-base font-semibold text-gray-900">
                  Episode {film.episode_id}: {film.title}
                </h3>

                <div className="text-[13px] text-gray-500 space-y-2">
                  <p>
                    <span className="font-medium">Director:</span> {film.director}
                  </p>
                  <p>
                    <span className="font-medium">Producer:</span> {film.producer}
                  </p>
                  <p>
                    <span className="font-medium">Release Date:</span>{' '}
                    {new Date(film.release_date).toLocaleDateString()}
                  </p>
                </div>

                <p className="text-sm text-gray-600 italic leading-relaxed">
                  {film.opening_crawl.substring(0, 200)}...
                </p>

              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
};

export default CharacterDetails;
