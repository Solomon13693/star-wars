import React from 'react';
import SidebarLink from './SidebarLink';
import { XMarkIcon } from '@heroicons/react/24/solid';
import { Link, useLocation } from 'react-router-dom';

interface LinkItem {
    href: string;
    icon: any;
    text: string;
    isRoot?: boolean;
}

interface SidebarProps {
    open: boolean;
    setOpen: (open: boolean) => void;
    basePath: string;
    links: LinkItem[];
}

const SideBar: React.FC<SidebarProps> = ({ open, setOpen, basePath, links }) => {

    const location = useLocation();
    const pathname = location.pathname;

    const handleLinkClick = () => {
        setTimeout(() => {
            setOpen(false);
        }, 100);
    };

    return (
        <>

            {open && (
                <div className="fixed inset-0 bg-black/40 blur-lg block xl:hidden z-5"
                    onClick={() => setOpen(false)}
                />
            )}

            <aside className={`fixed z-10 inset-y-0 left-0 flex flex-col overflow-x-hidden px-5 transition-all 
                    duration-200 -translate-x-full bg-primary border-0 overflow-y-auto scrollbar-thin ${open && 'translate-x-0'} max-w-72 xl:translate-x-0 w-72`}>

                <div className="flex items-center justify-center py-12">

                    <Link to={basePath} className="block ml-2 mx-auto text-center text-sm whitespace-nowrap" onClick={handleLinkClick}>
                        <img
                            src='/img/logo.png'
                            width={100}
                            height={80}
                            alt="Logo"
                            className="w-20 md:w-24 transition-all duration-200 ease-soft-in-out"
                        />
                    </Link>

                    <button onClick={() => setOpen(false)} className='bg-white text-primary size-7 rounded-full 
                        flex items-center justify-center border-none xl:hidden'>
                        <XMarkIcon className='size-5' />
                    </button>

                </div>

                <div className="flex-grow pt-5">
                    <ul className="flex flex-col pl-0 mb-0 list-none space-y-5">
                        {links.map((link, index) => {

                            const fullHref = link.isRoot ? link.href : `${basePath}${link.href}`;

                            const isActive = React.useMemo(() => {
                                if (pathname === fullHref) return true;
                                if (fullHref === basePath) {
                                    return pathname === basePath;
                                }
                                return pathname.startsWith(fullHref) &&
                                    (pathname.length === fullHref.length || pathname.charAt(fullHref.length) === '/');
                            }, [pathname, fullHref, basePath]);

                            return (
                                <li key={index} className="w-full">
                                    <SidebarLink
                                        href={fullHref}
                                        Icon={link.icon}
                                        text={link.text}
                                        isActive={isActive}
                                        onClick={handleLinkClick}
                                    />
                                </li>
                            );
                        })}
                    </ul>
                </div>

            </aside>
        </>
    );
};

export default SideBar;