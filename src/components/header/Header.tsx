import React from 'react'
import { Bars2Icon } from '@heroicons/react/24/solid';
import SearchBar from './SearchBar';

interface HeaderProps {
    setOpen: (open: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ setOpen }) => {

    return (
        <header className="flex flex-wrap sm:justify-start sm:flex-nowrap z-50 w-full py-3 !bg-white">

            <nav className="flex basis-full items-center w-full mx-auto px-3 md:px-6">

                <div className="w-full flex items-center ml-auto justify-between sm:gap-x-3 ">

                    <div className="mr-5 md:mr-8">

                        <SearchBar />

                    </div>

                    {/* MENU BAR ICON */}
                    <div className="xl:hidden">
                        <button onClick={() => setOpen(true)} className='text-black bg-transparent border-none'>
                            <Bars2Icon className='size-5 text-black' />
                        </button>
                    </div>

                </div>

            </nav>

        </header>
    )
}

export default Header