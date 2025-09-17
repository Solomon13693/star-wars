import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { favoritesService } from '../services';
import type { Character } from '../types';
import { HeartIcon } from '@heroicons/react/24/solid';
import { Button, CharacterCard, CharacterCardSkeleton } from '../components';
import toast from 'react-hot-toast';

const FavouriteView = () => {

  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFavorites();

    // Listen for custom events when favorites are modified
    const handleFavoritesChange = () => {
      refreshFavorites();
    };

    // Add event listener for favorites changes
    window.addEventListener('favoritesChanged', handleFavoritesChange);

    // Cleanup event listener on unmount
    return () => {
      window.removeEventListener('favoritesChanged', handleFavoritesChange);
    };
  }, []);

  const loadFavorites = () => {
    try {
      const favoriteCharacters = favoritesService.getFavorites();
      setCharacters(favoriteCharacters);
    } catch (error) {
      toast.error('Failed to load favorites');
    } finally {
      setLoading(false);
    }
  };

  const refreshFavorites = () => {
    loadFavorites();
  };


  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all favorites?')) {
      try {
        favoritesService.clearFavorites();
        setCharacters([]);
        toast.success('All favorites cleared');
      } catch (error) {
        console.error('Error clearing favorites:', error);
        toast.error('Failed to clear favorites');
      }
    }
  };

  return (
    <div className="mx-auto">

      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">

        <div>
            <h1 className="text-xl font-semibold text-gray-900 mb-1">My Favorites Characters</h1>
            <p className="text-xs text-gray-500">
              {characters.length > 0
                ? `You have ${characters.length} favorite character${characters.length !== 1 ? 's' : ''}`
                : 'No favorite characters yet'
              }
            </p>
        </div>

        <Button onClick={handleClearAll} color='danger' className='rounded-full'>
            Clear All
        </Button>

      </div>

        {loading ? (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
            {Array.from({ length: 12 }).map((_, index) => (
              <CharacterCardSkeleton key={index} />
            ))}
          </div>

        ) : characters.length > 0 ? (
          <>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
              {characters.map((character, index) => (
                <CharacterCard key={index} character={character} />
              ))}
            </div>

          </>
        ) : (

        <div className="flex flex-col items-center justify-center space-y-2 text-center py-12">

          <HeartIcon className="size-14 text-gray-300 mx-auto" />

          <h3 className="text-lg font-semibold text-gray-900">No Favorites Yet</h3>

          <p className="text-sm text-gray-500 mb-6">
              Start exploring characters and add them to your favorites to see them here.
          </p>

          <Link to="/">
              <Button color='primary' size='lg' className='px-12 rounded-full'>
                Explore
            </Button>
          </Link>

        </div>
        
      )}
    </div>
  );
};

export default FavouriteView;