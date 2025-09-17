import React from 'react';

const CharacterCardSkeleton: React.FC = () => {
  return (
    <div className="cursor-pointer group relative rounded-xl bg-white border border-slate-200 animate-pulse">

      <div className="relative overflow-hidden rounded-xl p-4">

        <div className="mt-1 mb-3">
          <div className="h-5 bg-gray-200 rounded w-3/4"></div>
        </div>

        <div className="space-y-2">

          <div className="flex items-center gap-2">
            <div className="h-4 w-4 bg-gray-200 rounded"></div>
            <div className="h-3 bg-gray-200 rounded w-20"></div>
          </div>

          <div className="flex items-center gap-2">
            <div className="h-4 w-4 bg-gray-200 rounded"></div>
            <div className="h-3 bg-gray-200 rounded w-16"></div>
          </div>

          <div className="flex items-center gap-2">
            <div className="h-4 w-4 bg-gray-200 rounded"></div>
            <div className="h-3 bg-gray-200 rounded w-24"></div>
          </div>

          <div className="flex items-center gap-2">
            <div className="h-4 w-4 bg-gray-200 rounded"></div>
            <div className="h-3 bg-gray-200 rounded w-28"></div>
          </div>
        </div>

        <div className="absolute top-3 right-3">
          <div className="size-6 bg-gray-200 rounded-full"></div>
        </div>
        
      </div>

    </div>
  );
};

export default CharacterCardSkeleton;
