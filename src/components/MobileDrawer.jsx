import React, { useEffect } from 'react'

function MobileDrawer({ isOpen, onClose }) {
    // Prevent body scroll when drawer is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }
        return () => {
            document.body.style.overflow = 'unset'
        }
    }, [isOpen])

    return (
        <>
            {/* Backdrop */}
            <div
                className={`fixed inset-0 bg-black/70 backdrop-blur-sm z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                onClick={onClose}
            />

            {/* Drawer */}
            <div
                className={`fixed top-0 right-0 h-full w-[280px] bg-surface-dark border-l border-white/10 z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                <div className="flex flex-col h-full p-6">
                    {/* Close Button */}
                    <div className="flex justify-end mb-8">
                        <button
                            onClick={onClose}
                            className="text-white hover:text-primary transition-colors"
                            aria-label="Close menu"
                        >
                            <span className="material-symbols-outlined text-[28px]">close</span>
                        </button>
                    </div>

                    {/* Navigation Links */}
                    <nav className="flex flex-col gap-6">
                        <a
                            href="#inventory"
                            className="text-white hover:text-primary text-lg font-medium transition-colors py-2 border-b border-white/10"
                            onClick={onClose}
                        >
                            Inventory
                        </a>
                        <a
                            href="#services"
                            className="text-white hover:text-primary text-lg font-medium transition-colors py-2 border-b border-white/10"
                            onClick={onClose}
                        >
                            Services
                        </a>
                        <a
                            href="#about"
                            className="text-white hover:text-primary text-lg font-medium transition-colors py-2 border-b border-white/10"
                            onClick={onClose}
                        >
                            About
                        </a>
                    </nav>

                    {/* CTA Button */}
                    <div className="mt-auto">
                        <button className="w-full flex items-center justify-center rounded-lg h-12 px-6 bg-primary hover:bg-primary/90 text-white text-sm font-bold tracking-wide transition-all shadow-[0_0_15px_rgba(194,10,10,0.3)]">
                            Book Test Drive
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default MobileDrawer
