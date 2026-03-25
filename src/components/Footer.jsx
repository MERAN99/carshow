import React from 'react'

function Footer() {
    return (
        <footer className="bg-black border-t border-white/10 pt-16 pb-8">
            <div className="max-w-[1440px] mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2 text-white mb-2">
                            <span className="material-symbols-outlined text-primary text-3xl">directions_car</span>
                            <h3 className="text-xl font-bold uppercase tracking-tight">Velora Motors</h3>
                        </div>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Redefining the luxury automotive buying experience. Speed, elegance, and exclusivity.
                        </p>
                    </div>

                    {/* Showroom Links */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Showroom</h4>
                        <ul className="flex flex-col gap-3 text-sm text-gray-400">
                            <li><a className="hover:text-primary transition-colors" href="#new">New Arrivals</a></li>
                            <li><a className="hover:text-primary transition-colors" href="#preowned">Pre-Owned</a></li>
                            <li><a className="hover:text-primary transition-colors" href="#sell">Sell Your Car</a></li>
                            <li><a className="hover:text-primary transition-colors" href="#financing">Financing</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Contact</h4>
                        <ul className="flex flex-col gap-3 text-sm text-gray-400">
                            <li className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-sm">location_on</span>
                                1200 Speedway Blvd, CA
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-sm">call</span>
                                +1 (555) 012-3456
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-sm">mail</span>
                                concierge@velora.com
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Stay Updated</h4>
                        <p className="text-gray-500 text-xs mb-4">Subscribe for exclusive updates on new arrivals.</p>
                        <div className="flex gap-2">
                            <input
                                className="bg-white/5 border border-white/10 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-primary w-full"
                                placeholder="Email Address"
                                type="email"
                            />
                            <button className="bg-white/10 hover:bg-primary text-white p-2 rounded transition-colors">
                                <span className="material-symbols-outlined text-sm">arrow_forward</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-600 text-xs">© 2024 Velora Motors. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a className="text-gray-600 hover:text-white transition-colors text-xs" href="#privacy">Privacy Policy</a>
                        <a className="text-gray-600 hover:text-white transition-colors text-xs" href="#terms">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
