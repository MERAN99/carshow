import React from 'react'
import CarCard from '../components/CarCard'

function Home() {
    const featuredCars = [
        {
            id: '1',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCRO5I6A3vbNjXU6f16ExvQq-1yLevQIA_rBumfefIApnyFPy_1XKh2xopU8W84WRDeFP2aCAz8YCiQgFmoHciIzGgb4YYEx2qCjxL2okw4EYhQPEDJ3p__qK3rFs8jZt3yQOaaOGhLfjtMVsmo2vlxj9TPgYN1PCyYUlM8Mn4FOg6FB8z1S_APupiT2kXRNSPeFHMv5Kqy_9Qu6z7r2F3PGQjy-RG5mtelJo12c4Zshlk6RoSDzFG-i9vyMg5Fd8YltU-hQbzWHOY',
            title: 'Velora GT Coupe',
            specs: '2024 • 3.8L Twin-Turbo V8',
            price: '$245,000',
            status: 'In Stock'
        },
        {
            id: '2',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDWq9szy5mIzmbWrPL7WlC4dZ-e3E4Lz1jEmpt5D-oVxUkahdkcGP-7nyaBprk1tkpnr-hyERBOoXtcWkhOwJHI6bVeJU8fAt3Jh-S5e2XN6xMrA3HLW8PGX4o_jBBgSxVRjjmEkllu8cu3bIL1cZtxoqz2x4ZjjSQfjvcMokc4I3v7WUn3ISG0iyXqmwMQxZ9t0C4bSJClI-55X7-P-QdxU5vCmfJ1JBx4olihM4k4a909zaPu15SHK1Rqlb35Cfc3vev9rPaYhCI',
            title: 'The Phantom Series',
            specs: '2023 • Electric Performance',
            price: '$185,000',
            status: 'In Stock'
        },
        {
            id: '3',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJxIRhs5jfCR1wcuOpvsKK86huOxkQ0KNvclVoNiGJTENr5rOgAaj_2R9DsQFTTdWf5unUm_4TvsrpWGFtXQxU9bAXo1Gxq9ahA4Q0lHRFTsPRdq_LZdlVTlYT3ea11qHl5G4cDeVGY3T0tOaVaL_wC_poWThq5UZhWejTff_GmxwGS4H3OwrzRPPNAj7roj0ioN3xnK9jPP06lvmCTTkxNKBX79QQTiVbPfkpERVzcAXoLPG8D9rP2N7WBx7COiIAU6Ql_th9MNY',
            title: 'Apex Spider',
            specs: '2023 • 5.2L V10',
            price: '$310,000',
            status: 'Sold'
        }
    ]

    return (
        <div className="w-full">
            {/* Hero Section */}
            <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
                {/* Background Image */}
                <div
                    className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transform scale-105"
                    style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBJH2TXXqEXNwVVuq0YMY-F86XFohQD_MpTXnQd6fgng_nAlrlxDtHcQoxtihFyTodZtr1ijkWkuRN3uqgz1z4q9QG6gLHOjwB_tIN1t0l_WhI0nzQIYle-YDyOZace8QcDRyxwC60R5PQb4ol3nulNAKTce4PTkUM8foCjCmx214P43X_z1jf71dxnFR2M5zUNrpHaFproafIhLrdt2q69APdt_3C0YqE1lneUfpEms8rdaFnxCKk2dmuI0I6pK1lhWAMd5da9I1w')" }}
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 z-10 hero-gradient" />

                {/* Content */}
                <div className="relative z-20 container mx-auto px-6 flex flex-col items-center text-center mt-20">
                    <span className="text-primary font-bold tracking-[0.2em] text-sm uppercase mb-4">Excellence in Motion</span>
                    <h1 className="text-white text-5xl md:text-7xl lg:text-8xl font-extrabold leading-tight tracking-tight mb-6 max-w-4xl drop-shadow-2xl">
                        Performance Meets <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Perfection</span>
                    </h1>
                    <p className="text-gray-300 text-lg md:text-xl font-light max-w-2xl mb-10 leading-relaxed">
                        Experience the pinnacle of automotive engineering. Discover a curated collection of the world's most exclusive machines.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button className="flex items-center justify-center rounded-lg h-14 px-8 bg-primary hover:bg-red-700 text-white text-base font-bold tracking-wide transition-all shadow-lg hover:shadow-red-900/50">
                            Explore Inventory
                        </button>
                        <button className="flex items-center justify-center rounded-lg h-14 px-8 border border-white/20 bg-white/5 hover:bg-white/10 text-white text-base font-medium backdrop-blur-sm transition-all">
                            View Brand Story
                        </button>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce">
                    <span className="material-symbols-outlined text-white/50 text-3xl">keyboard_arrow_down</span>
                </div>
            </section>

            {/* Stats Section */}
            <div className="bg-background-dark border-b border-white/5 py-12 relative z-30">
                <div className="max-w-[1440px] mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10">
                        <div className="flex flex-col items-center text-center px-4 pt-4 md:pt-0">
                            <span className="text-4xl md:text-5xl font-bold text-white mb-2">20+</span>
                            <span className="text-gray-400 text-sm uppercase tracking-wider font-medium">Years of Excellence</span>
                        </div>
                        <div className="flex flex-col items-center text-center px-4 pt-8 md:pt-0">
                            <span className="text-4xl md:text-5xl font-bold text-white mb-2">500+</span>
                            <span className="text-gray-400 text-sm uppercase tracking-wider font-medium">Luxury Cars Sold</span>
                        </div>
                        <div className="flex flex-col items-center text-center px-4 pt-8 md:pt-0">
                            <span className="text-4xl md:text-5xl font-bold text-white mb-2">40+</span>
                            <span className="text-gray-400 text-sm uppercase tracking-wider font-medium">Global Destinations</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Featured Vehicles */}
            <section className="py-24 bg-background-dark relative" id="inventory">
                <div className="max-w-[1440px] mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                        <div>
                            <h2 className="text-white text-3xl md:text-4xl font-bold mb-3 tracking-tight">Featured Vehicles</h2>
                            <p className="text-gray-400">Curated specifically for the driven.</p>
                        </div>
                        <a className="text-primary hover:text-red-400 font-bold flex items-center gap-1 group transition-colors" href="#all">
                            View Full Inventory
                            <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
                        </a>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredCars.map((car) => (
                            <CarCard key={car.id} {...car} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Brand Story Section */}
            <section className="py-24 bg-[#150a0a] relative overflow-hidden" id="about">
                {/* Decorative background elements */}
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />

                <div className="max-w-[1440px] mx-auto px-6 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="lg:w-1/2">
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/50 aspect-[4/3] group">
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-[2s] group-hover:scale-105"
                                    style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBQBld63qNHCqrnc-XLqN_JwJdgkoO_V-xTcUo59Ogcbp7--5Fz9L_n9sC9Hxm-3xFoYlbzImBidc2xygyIomVT0vrBDWPobdPmtiOX5IIpWfo8UT0Nb9yQZtJFRhHKv3Q_eXMuD5LV2G_5kgFCdAfxlh1D4eEJ910vMWvOMykSgBhjCT9BQuGkPWYwYiBIgqTOrYpZQAQYY-80N0jtOXYzchyTM77wWSFoNQVmBqKU3XBnpxx5q3HIUqLZu05Hlo_6k1FTw2aIbiE')" }}
                                />
                                {/* Subtle overlay */}
                                <div className="absolute inset-0 bg-black/20" />
                            </div>
                        </div>

                        <div className="lg:w-1/2">
                            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-2 block">Our Heritage</span>
                            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">Crafted for the driven.</h2>
                            <p className="text-gray-400 text-lg leading-relaxed mb-8">
                                Velora Motors isn't just a dealership; it's a curator of automotive art. For over two decades, we have connected discerning collectors with machines that redefine the boundaries of speed and luxury.
                            </p>
                            <div className="flex flex-col gap-4 border-l-2 border-primary/30 pl-6 mb-10">
                                <div>
                                    <h4 className="text-white font-bold text-lg">Meticulous Selection</h4>
                                    <p className="text-gray-500 text-sm mt-1">Every vehicle undergoes a 150-point inspection.</p>
                                </div>
                                <div>
                                    <h4 className="text-white font-bold text-lg">Global Concierge</h4>
                                    <p className="text-gray-500 text-sm mt-1">Door-to-door delivery, anywhere in the world.</p>
                                </div>
                            </div>
                            <button className="text-white border-b border-primary pb-1 hover:text-primary transition-colors font-medium flex items-center w-fit gap-2 group">
                                Read Our Full Story
                                <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Large CTA Section */}
            <section className="relative py-32 bg-background-dark flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 z-0 opacity-40 bg-cover bg-center bg-fixed"
                    style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBJl9zDJ-t7KYymVPSNPCwa-sHG6RH3BB9kl3CJ5BQ-Yt09POgOLG8fC7cgxEzWx1c2S6nLRfIXm5SKShGJ05CzmN16qINqZd24ZIa1rNbqXMMKHPQbZGUd27viQKYX7aMyt38zENVeWrvIoyEKcz7IJLO5YgPCobv870IOMKTuGxKUYBU7CldTqQoLf_05NgWh3PPYXtXcYlcV6AZaUtxYPs0sXGN0C1YrFRQocERjl9fEMpxYmsqrqlgwb37VglYQWm-onpmyFZg')" }}
                />
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-background-dark via-background-dark/80 to-transparent" />

                <div className="relative z-20 text-center max-w-3xl px-6">
                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Ready to Drive?</h2>
                    <p className="text-gray-300 text-lg mb-10">
                        Join the exclusive circle of Velora owners today. Your dream machine awaits in our showroom.
                    </p>
                    <button className="inline-flex items-center justify-center rounded-lg h-14 px-10 bg-primary hover:bg-primary/90 text-white text-lg font-bold tracking-wide transition-all shadow-[0_0_20px_rgba(194,10,10,0.4)] hover:scale-105 hover:shadow-[0_0_30px_rgba(194,10,10,0.6)]">
                        Explore Collection
                    </button>
                </div>
            </section>
        </div>
    )
}

export default Home
