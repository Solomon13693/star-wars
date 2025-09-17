import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { swapiService, searchHistoryService } from '../services';
import type { Character } from '../types';
import { ChevronLeftIcon } from '@heroicons/react/24/solid';
import { Button, CharacterCard, CharacterCardSkeleton } from '../components';
import toast from 'react-hot-toast';

const SearchView = () => {

  const { term } = useParams<{ term: string }>();
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalResults, setTotalResults] = useState(0);

  useEffect(() => {
    if (term) {
      searchCharacters(term, 1);
    }
  }, [term]);

  const searchCharacters = async (searchTerm: string, page: number) => {
    try {
      setLoading(true);
      const response = await swapiService.searchCharacters(searchTerm, page);
      setCharacters(response.results);
      setTotalResults(response.count);
    } catch (err) {
      toast.error('Failed to search characters');
    } finally {
      setLoading(false);
    }
  };

  const getCharacterId = (character: Character) => {
    return swapiService.getCharacterId(character);
  };

  useEffect(() => {
    if (characters.length > 0 && term) {
      characters.forEach(character => {
        searchHistoryService.addToHistory({
          id: getCharacterId(character),
          name: character.name,
          type: 'people'
        });
      });
    }
  }, [characters, term]);


  return (
    <div className="mx-auto">

      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">

        <div>

          <Link to="/" className="inline-flex items-center text-sm font-medium 
            text-blue-600 hover:text-blue-800 transition-colors mb-">
            <ChevronLeftIcon className="w-4 h-4 mr-2" />
            Back to Home
          </Link>

          <h1 className="text-xl font-semibold text-gray-900 mb-1">
            Search Results for "{term}"
          </h1>

          <p className="text-xs text-gray-500">
            {totalResults > 0
              ? `Found ${totalResults} character${totalResults !== 1 ? 's' : ''}`
              : 'No characters found'
            }
          </p>
        </div>

      </div>

      {loading ? (

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
          {Array.from({ length: 12 }).map((_, index) => (
            <CharacterCardSkeleton key={index} />
          ))}
        </div>

      ) : totalResults > 0 ? (
        <>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
            {characters.map((character, index) => (
              <CharacterCard key={index} character={character} />
            ))}
          </div>

        </>
      ) : (

        <div className="flex flex-col items-center justify-center space-y-2 text-center py-12">

          <h3 className="text-lg font-semibold text-gray-900">No Characters Found</h3>

          <p className="text-sm text-gray-500 mb-6">
            No characters found matching your search "{term}".
          </p>

          <Link to="/">
            <Button color='primary' size='lg' className='px-12 rounded-full'>
              Browse All Characters
            </Button>
          </Link>

        </div>

      )}
    </div>
  );
};

export default SearchView;