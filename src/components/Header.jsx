import React from 'react'
import { Link } from 'react-router-dom'

function Header({ onMenuClick }) {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass-header border-b border-white/5">
            <div className="max-w-[1440px] mx-auto px-6 py-4 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-3 text-white">
                    <div className="w-8 h-8 text-primary">
                        <span className="material-symbols-outlined text-[32px]">directions_car</span>
                    </div>
                    <h2 className="text-white text-xl font-bold tracking-tight uppercase">Velora Motors</h2>
                </Link>

                <div className="hidden md:flex items-center gap-10">
                    <a className="text-gray-300 hover:text-white text-sm font-medium tracking-wide transition-colors" href="#inventory">
                        Inventory
                    </a>
                    <a className="text-gray-300 hover:text-white text-sm font-medium tracking-wide transition-colors" href="#services">
                        Services
                    </a>
                    <a className="text-gray-300 hover:text-white text-sm font-medium tracking-wide transition-colors" href="#about">
                        About
                    </a>
                </div>

                <div className="flex items-center gap-4">
                    <button className="hidden md:flex items-center justify-center rounded-lg h-10 px-6 bg-primary hover:bg-primary/90 text-white text-sm font-bold tracking-wide transition-all shadow-[0_0_15px_rgba(194,10,10,0.3)] hover:shadow-[0_0_25px_rgba(194,10,10,0.5)]">
                        Book Test Drive
                    </button>
                    <button
                        className="md:hidden text-white"
                        onClick={onMenuClick}
                        aria-label="Open menu"
                    >
                        <span className="material-symbols-outlined">menu</span>
                    </button>
                </div>
            </div>
        </nav>
    )
}

export default Header
