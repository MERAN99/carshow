import React from 'react'
import { Link } from 'react-router-dom'

function CarCard({ id, image, title, specs, price, status, onDetailsClick }) {
    const isSold = status === 'Sold'

    return (
        <div className={`group relative bg-surface-dark rounded-xl overflow-hidden border border-white/5 hover:border-primary/50 transition-colors duration-300 flex flex-col ${isSold ? 'opacity-75' : ''}`}>
            <div className="aspect-[4/3] overflow-hidden relative">
                <div className={`absolute top-4 right-4 z-10 px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider border ${isSold
                        ? 'bg-primary shadow-lg shadow-red-900/50'
                        : 'bg-black/60 backdrop-blur-md border-white/10'
                    }`}>
                    {status}
                </div>
                <div
                    className={`w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110 ${isSold ? 'grayscale group-hover:grayscale-0' : ''}`}
                    style={{ backgroundImage: `url(${image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-dark via-transparent to-transparent opacity-80" />
            </div>

            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-white mb-1">{title}</h3>
                <p className="text-gray-400 text-sm mb-4">{specs}</p>

                <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-4">
                    <span className={`font-bold text-lg ${isSold ? 'text-gray-500 line-through' : 'text-primary'}`}>
                        {price}
                    </span>
                    {isSold ? (
                        <button
                            className="text-white text-sm font-medium hover:text-primary transition-colors flex items-center gap-1 cursor-not-allowed"
                            disabled
                        >
                            Unavailable
                        </button>
                    ) : (
                        <Link
                            to={`/car/${id}`}
                            className="text-white text-sm font-medium hover:text-primary transition-colors flex items-center gap-1"
                        >
                            Details <span className="material-symbols-outlined text-sm">arrow_outward</span>
                        </Link>
                    )}
                </div>
            </div>
        </div>
    )
}

export default CarCard
