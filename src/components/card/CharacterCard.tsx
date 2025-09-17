import React, { useState, useEffect } from "react";
import type { Character } from "./../../types";
import {
    ArrowsUpDownIcon,
    ScaleIcon,
    UserIcon,
    CalendarIcon,
} from "@heroicons/react/24/outline";
import { HeartIcon } from "@heroicons/react/24/solid";
import { Link } from "react-router-dom";
import { swapiService, favoritesService } from "../../services";
import toast from "react-hot-toast";

interface CharacterCardProps {
    character: Character;
    showFavoriteButton?: boolean;
}

const CharacterCard: React.FC<CharacterCardProps> = ({ 
    character, 
    showFavoriteButton = true
}) => {

    const getCharacterId = (character: Character) => {
        return swapiService.getCharacterId(character);
    };
    
    console.log(character)
    const id = getCharacterId(character)
    console.log(id)

    const [isFavorite, setIsFavorite] = useState(false);

    useEffect(() => {
        setIsFavorite(favoritesService.isFavorite(character.url));
    }, [character.url]);

    const handleToggleFavorite = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        
        if (isFavorite) {
            favoritesService.removeFavorite(character.url);
            setIsFavorite(false);
            toast.success(`${character.name} removed from favorites`);
        } else {
            favoritesService.addFavorite(character);
            setIsFavorite(true);
            toast.success(`${character.name} added to favorites`);
        }

        // Dispatch custom event to notify other components of favorites change
        window.dispatchEvent(new CustomEvent('favoritesChanged'));
    };

    return (
        <Link to={`/${getCharacterId(character)}`}
            className="cursor-pointer group relative rounded-xl bg-white border border-slate-200">
            <div className="bg-quick-link-hover"></div>

            <div className="relative overflow-hidden rounded-xl p-4">

                <h2 className="mt-1 font-medium text-base text-slate-900">
                    <span className="absolute -inset-px rounded-xl" aria-hidden="true" />
                    {character.name}
                </h2>

                <div className="mt-3 space-y-2 text-xs text-slate-600 leading-6">

                    <div className="flex items-center gap-2">
                        <ArrowsUpDownIcon className="h-4 w-4 text-slate-500" />
                        <span>
                            <span className="font-medium">Height:</span> {character.height}
                        </span>
                    </div>

                    <div className="flex items-center gap-2">
                        <ScaleIcon className="h-4 w-4 text-slate-500" />
                        <span>
                            <span className="font-medium">Mass:</span> {character.mass}
                        </span>
                    </div>

                    <div className="flex items-center gap-2">
                        <UserIcon className="h-4 w-4 text-slate-500" />
                        <span>
                            <span className="font-medium">Gender:</span> {character.gender}
                        </span>
                    </div>

                    <div className="flex items-center gap-2">
                        <CalendarIcon className="h-4 w-4 text-slate-500" />
                        <span>
                            <span className="font-medium">Birth Year:</span>{" "}
                            {character.birth_year}
                        </span>
                    </div>

                </div>

                {showFavoriteButton && (
                    <button 
                        onClick={handleToggleFavorite}
                        className={`cursor-pointer absolute top-3 right-3 flex items-center justify-center size-6 p-1 rounded-full transition-colors ${
                            isFavorite 
                                ? 'bg-red-100 text-red-500 hover:bg-red-200' 
                                : 'bg-gray-100 text-gray-400 hover:bg-red-100 hover:text-red-400'
                        }`}
                        title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}>
                        <HeartIcon className="size-4" />
                    </button>
                )}

            </div>

        </Link>
    );
};

export default CharacterCard;
