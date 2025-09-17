'use client'

import React, { useRef, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { useClickOutside } from '../../lib';
import History from './History';
import { Button } from '../ui';

function useDebounce(callback: (...args: any[]) => void, delay: number) {
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

    const debouncedFunction = (...args: any[]) => {
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => {
            callback(...args);
        }, delay);
    };

    useEffect(() => {
        return () => {
            if (timer.current) clearTimeout(timer.current);
        };
    }, []);

    return debouncedFunction;
}

const SearchBar = () => {

    const navigate = useNavigate();
    const [open, setOpen] = useState(false)
    const dropdownRef = useRef<any>(null);

    useClickOutside(dropdownRef, () => setOpen(false));

    const [searchTerm, setSearchTerm] = useState('');
    const [inputValue, setInputValue] = useState('');

    const handleDebouncedSearch = useDebounce((value: string) => {
        setSearchTerm(value);
    }, 700);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        setInputValue(value);
        handleDebouncedSearch(value);
    };

    const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter' && inputValue.trim()) {
            navigate(`/search/${encodeURIComponent(inputValue.trim())}`);
            setOpen(false);
            setInputValue('');
            setSearchTerm('');
        }
    };

    const handleSearchClick = () => {
        if (inputValue.trim()) {
            navigate(`/search/${encodeURIComponent(inputValue.trim())}`);
            setOpen(false);
            setInputValue('');
            setSearchTerm('');
        }
    };

    return (
        <div ref={dropdownRef} className=''>

            <ul className="">
                <input
                    onClick={() => setOpen(true)}
                    type="text"
                    readOnly
                    className="form-control bg-gray-200 border-none sm:w-96 focus:shadow-none text-xs placeholder:text-gray-800 
                    py-2.5 md:py-3 text-gray-800 px-6 cursor-pointer"
                    placeholder='Search characters...'
                />
            </ul>

            {open && (
                <div className="fixed inset-0 bg-black/50 z-40 blur-3xl" onClick={() => setOpen(false)}></div>
            )}

            <div className={`overflow-y-auto duration-500 ${open ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-2'} z-50 absolute top-8 left-1/2 -translate-x-1/2 w-[95%] m-auto sm:w-full sm:max-w-2xl lg:max-w-3xl p-5 bg-white rounded-xl shadow-search_bar max-h-[80vh]`}>

                <div className="mb-5">
                    <div className="flex gap-2">
                        <input
                            type="search"
                            value={inputValue}
                            onChange={handleChange}
                            onKeyDown={handleKeyPress}
                            className="form-control bg-[#FBFBFB] border-gray-400 text-xs placeholder:text-gray-600 text-gray-800 px-6 cursor-pointer py-3 flex-1"
                            placeholder='Enter search term...'
                        />
                        <Button onClick={handleSearchClick}
                            disabled={!inputValue.trim()} color='primary' size='lg' className='px-5 rounded-xl'>
                            Search
                        </Button>
                    </div>
                </div>

                {searchTerm === '' && (
                    <History setOpen={setOpen} />
                )}

            </div>

        </div>
    )
}

export default SearchBar
