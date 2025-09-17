import { useState, useEffect } from 'react';
import { swapiService } from '../services';
import type { Character } from '../types';
import toast from 'react-hot-toast';
import { CharacterCard, CharacterCardSkeleton, Pagination } from '../components';

const HomeView = () => {

  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchCharacters = async (page: number) => {
    try {
      setLoading(true);
      const response = await swapiService.getCharacters(page);
      setCharacters(response.results);
      setTotalPages(Math.ceil(response.count / 10));
    } catch (err) {
      toast.error('Failed to load characters');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCharacters(currentPage);
  }, [currentPage]);


  return (
    <div className="mx-auto">

      <div className="mb-8">
        <h1 className="text-xl font-semibold text-gray-900 mb-1">Star Wars Characters</h1>
        <p className="text-xs text-gray-500">Explore the characters from a galaxy far, far away...</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
        {loading ? (
          Array.from({ length: 12 }).map((_, index) => (
            <CharacterCardSkeleton key={index} />
          ))
        ) : (
          characters.map((character, index) => (
            <CharacterCard key={index} character={character} />
          ))
        )}
      </div>

      {!loading && totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}

    </div>
  );
};

export default HomeView;