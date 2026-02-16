import React, { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'

const Hero = () => {

    return (
        <section className={`dark:bg-slate-950 bg-white dark:text-slate-50 py-24 px-6 text-center h-screen`}>
            <div className='max-w-4xl mx-auto'>

                <span className='inline-block px-3 py-1 mb-6 text-xs font-semibold tracking-wider text-blue-500 uppercase bg-blue-500/10 rounded-full'>
                    React Context Mastery
                </span>


                <h1 className='text-4xl md:text-6xl font-extrabold tracking-tight mb-6'>
                    Simplify Your State with <span className='text-blue-500'>Context API</span>
                </h1>


                <p className='text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed'>
                    Ditch prop-drilling forever. Learn how to manage global state elegantly
                    using React's built-in tools for a cleaner, more scalable codebase.
                </p>


                <div className='flex flex-col sm:flex-row justify-center gap-4'>
                    <button className='px-8 py-3 dark:bg-blue-600 dark:hover:bg-blue-700 dark:text-white font-medium rounded-lg transition-all shadow-lg shadow-blue-500/20 bg-blue-600 hover:bg-blue-700 text-white'>
                        Get Started
                    </button>
                    <button className='px-8 py-3 border dark:border-slate-700 dark:hover:bg-slate-900 dark:text-slate-300 font-medium rounded-lg transition-all bg-blue-500/10 text-blue-500'>
                        View Documentation
                    </button>
                </div>
            </div>
        </section>
    )
}

export default Hero
