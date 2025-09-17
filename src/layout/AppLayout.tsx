import { useState } from 'react'
import { Header, SideBar } from '../components'
import { HeartIcon, Squares2X2Icon } from '@heroicons/react/24/solid';
import { Outlet } from "react-router-dom"

const AppLayout = () => {

  const [open, setOpen] = useState(false)

  const links = [
    { href: '', icon: Squares2X2Icon, text: 'Home' },
    { href: 'favourites', icon: HeartIcon, text: 'Favourites' },
  ];

  return (
    <>

      <SideBar links={links} basePath="/" open={open} setOpen={setOpen} />

      <main className="relative h-full transition-all duration-200 xl:ml-[18.3rem] bg-[#F4F7FE]">

        <Header setOpen={setOpen} />

        <div className="w-full p-3 md:p-6 m-auto overflow-x-hidden  min-h-[calc(100vh-50px)]">

          <Outlet />

        </div>

      </main>

    </>
  )
}

export default AppLayout