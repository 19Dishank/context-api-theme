import React, { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'
import { IoMoonOutline } from 'react-icons/io5'
import { LuSunMedium } from 'react-icons/lu'

const Navbar = () => {
    const [theme, setTheme, toggle] = useContext(ThemeContext)

    return (
        <nav className={`h-16 bg-gray-100 dark:bg-slate-950 border-b border-slate-300 dark:border-slate-800 flex items-center justify-between px-10 `} >
            <div className='flex items-center gap-1 uppercase tracking-widest text-slate-50 font-bold'>
                <span className='text-blue-500'>Context</span>
                <span className='text-slate-500'>-</span>
                <span className='dark:text-white text-slate-900'>API</span>
            </div>

            <div

                className='flex items-center gap-4 '>
                <span

                    className='dark:text-slate-400 text-slate-700 text-xl font-medium hover:text-slate-950 dark:hover:text-white cursor-pointer transition-colors uppercase'>
                    <button
                        onClick={toggle} className='h-full hover:bg-gray-200  p-2 rounded-full dark:hover:bg-slate-800'>
                        {theme == "light" ? <IoMoonOutline /> : <LuSunMedium className='text-slate-50' />}
                    </button>
                </span>
            </div>
        </nav>
    )
}

export default Navbar
