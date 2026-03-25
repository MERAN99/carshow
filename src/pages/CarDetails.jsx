import React, { useState } from 'react'
import { useParams } from 'react-router-dom'

function CarDetails() {
    const { id } = useParams()
    const [activeImage, setActiveImage] = useState(0)

    const images = [
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDE3xwxTn_JrORMG_5MqlksCpsSUvo2QhxlI0d6LlEqd8diIz-z_iRZTqZH4o8o6OMtq9kshi7e5308JYsWs5_pvRHYBbHqrzIsbYURMxm4ky-PsSknyzb1nK1xWmTsSyM_lGIckcrpPGkJI8w9HUaCUyxWFtu3By-CkIGcuYx35H00yByAIiXlcjJRDOdseoGrQXHtDXsBzPrzlAd6Szw1Hk_XPtAbabwQqXWp8j1a10ILprBluOzO1-xfSlrArn6eRZHflBkUFCA',
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDstF8WyUFRnz1TmdUEujfgCgwQP3EuZya-rdBqfaOGGw9KJX2LrQrKodf_H7ldZ2_qGkOCrphArYacT-53Er1-9zHq4OElZyKaMBS1qJHkF2ghwi_mrt1PK4ODA64B9_x85pAI0vjgY7wHJvH2UdkPaq_XdflB1gDK8ujVOU50C_jWlMyVoEBI3LnSHsT13EV1GAzyQbLOaan2sL2on_QyEKN4wFAqoVf-ysO928JZL1jkEyPbTOpVaCJNqVBjYLDsyPPncSl33tA',
        'https://lh3.googleusercontent.com/aida-public/AB6AXuALJg3iEHBatdk8B864njGhHphYts0JMaXxTlwI-e_dwxCI8hvgNoyFM0kRMRIvBwNTEY1ITOLeSRLi0Jss2swFh9dMcWCgAakjicgj4rBrksiYxL7SkRDbp-uOeEkt0CQh8KREVMh06gisVwiJyBFJwJJlnyp6PfkKnDnkoXzMfqILEHIkYpiHQBqTjFuw7qsPj_UjuS60J14rjxTCTac6_i9IAWvkujlJ5KQc8gISDH55IBvE61MaDUlQIHGFK-W4pg5yf-zGlOc',
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBw7pjlBdhIBPS3dLF3g4Uwbx87s3tnqIrj5ekWY58lbWIxMoHTboWpEZL0UZRAOvbMhS8uQNGMHTI-C5vyZf93tUBnfcUcyujNWmDTjs7M-ZgIRoeV6jZNXWG1oYCOFzdw6jVFHZvQiWtMOycPdHT1gOio_5RGYG1tOZlqCledzpR-M-b785kDTLh7M_SrCgOxkEItRlGVZKjDn0wYKPejylrzCmDkomutKqbcHKdpi1VBSb9Bn2_191GpSzKbrZt-Odvh-6PBMY4'
    ]

    const handleBooking = (e) => {
        e.preventDefault()
        alert('Booking request submitted! Our concierge will contact you shortly.')
    }

    return (
        <div className="w-full pt-20">
            <main className="flex-grow w-full max-w-[1600px] mx-auto p-4 lg:p-6 pb-20">
                {/* Breadcrumb & Title Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 gap-4 border-b border-border-dark pb-6">
                    <div>
                        <nav className="flex items-center gap-2 text-xs text-primary/80 mb-2 font-medium tracking-wider uppercase">
                            <a className="hover:text-primary" href="/">Inventory</a>
                            <span className="text-border-dark">/</span>
                            <a className="hover:text-primary" href="#brand">Rolls-Royce</a>
                            <span className="text-border-dark">/</span>
                            <span className="text-white">Wraith</span>
                        </nav>
                        <h1 className="text-4xl lg:text-5xl font-bold text-white tracking-tight leading-none mb-2">
                            2024 Wraith Black Badge
                        </h1>
                        <p className="text-white/60 text-lg">The ultimate grand tourer.</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-white/50 mb-1">Price</p>
                        <p className="text-3xl font-bold text-primary">$385,000</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Column: Gallery & Details */}
                    <div className="lg:col-span-8 flex flex-col gap-8">
                        {/* Main Cinematic Gallery */}
                        <div className="relative group w-full aspect-[16/9] overflow-hidden rounded-xl bg-surface-dark">
                            <img
                                alt="Luxury car"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                src={images[activeImage]}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                                <div className="flex gap-2">
                                    <button className="bg-black/50 hover:bg-primary/80 backdrop-blur-md text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
                                        <span className="material-symbols-outlined text-[18px]">photo_library</span>
                                        View Gallery ({images.length})
                                    </button>
                                    <button className="bg-black/50 hover:bg-primary/80 backdrop-blur-md text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
                                        <span className="material-symbols-outlined text-[18px]">videocam</span>
                                        Watch Video
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Thumbnails Strip */}
                        <div className="grid grid-cols-4 gap-4">
                            {images.map((img, idx) => (
                                <div
                                    key={idx}
                                    className={`aspect-[4/3] rounded-lg overflow-hidden cursor-pointer transition-opacity ${activeImage === idx ? 'opacity-100 ring-2 ring-primary' : 'opacity-60 hover:opacity-100'
                                        }`}
                                    onClick={() => setActiveImage(idx)}
                                >
                                    <img
                                        alt={`Thumbnail ${idx + 1}`}
                                        className="w-full h-full object-cover"
                                        src={img}
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Description */}
                        <div className="bg-surface-dark rounded-xl p-8 border border-border-dark">
                            <h2 className="text-2xl font-bold text-white mb-4">The Epitome of Power and Grace</h2>
                            <p className="text-white/70 leading-relaxed mb-6">
                                Experience the unbridled power of the V12 engine combined with the silent luxury of the Wraith's cabin. Every stitch, every curve is designed for the ultimate driving experience. The Black Badge edition introduces a darker aesthetic, with black chrome detailing and enhanced performance tuning for a more spirited drive.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <span className="px-3 py-1 rounded-full bg-border-dark text-xs font-medium text-white/80">V12 Engine</span>
                                <span className="px-3 py-1 rounded-full bg-border-dark text-xs font-medium text-white/80">Bespoke Audio</span>
                                <span className="px-3 py-1 rounded-full bg-border-dark text-xs font-medium text-white/80">Starlight Headliner</span>
                                <span className="px-3 py-1 rounded-full bg-border-dark text-xs font-medium text-white/80">Heads-up Display</span>
                            </div>
                        </div>

                        {/* Technical Specifications Grid */}
                        <div>
                            <h3 className="text-xl font-bold text-white mb-4">Technical Specifications</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {[
                                    { icon: 'speed', label: '0-60 mph', value: '4.3 seconds' },
                                    { icon: 'bolt', label: 'Horsepower', value: '624 hp' },
                                    { icon: 'settings_suggest', label: 'Engine', value: '6.6L Twin-Turbo V12' },
                                    { icon: 'local_gas_station', label: 'Fuel Economy', value: '12/18 mpg' },
                                    { icon: 'directions_car', label: 'Drivetrain', value: 'Rear-Wheel Drive' },
                                    { icon: 'swap_driving_apps_wheel', label: 'Transmission', value: '8-Speed Auto' }
                                ].map((spec, idx) => (
                                    <div key={idx} className="flex items-center gap-4 bg-surface-dark p-4 rounded-lg border border-border-dark hover:border-primary/50 transition-colors">
                                        <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                            <span className="material-symbols-outlined">{spec.icon}</span>
                                        </div>
                                        <div>
                                            <p className="text-xs text-white/50 uppercase tracking-wide">{spec.label}</p>
                                            <p className="text-lg font-bold text-white">{spec.value}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Sticky Sidebar */}
                    <div className="lg:col-span-4 relative">
                        <div className="sticky top-24 space-y-6">
                            {/* Interest Form Card */}
                            <div className="bg-surface-dark rounded-xl p-6 border border-border-dark shadow-xl">
                                <h3 className="text-xl font-bold text-white mb-2">Interested?</h3>
                                <p className="text-sm text-white/60 mb-6">Schedule a private viewing or test drive at our showroom.</p>
                                <form className="space-y-4" onSubmit={handleBooking}>
                                    <div>
                                        <label className="block text-xs font-medium text-white/70 mb-1 ml-1">Full Name</label>
                                        <div className="relative">
                                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-white/40">
                                                <span className="material-symbols-outlined text-[18px]">person</span>
                                            </span>
                                            <input
                                                className="w-full bg-[#1a0c0c] border border-border-dark rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-white/20 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm"
                                                placeholder="John Doe"
                                                type="text"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-medium text-white/70 mb-1 ml-1">Phone Number</label>
                                        <div className="relative">
                                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-white/40">
                                                <span className="material-symbols-outlined text-[18px]">phone</span>
                                            </span>
                                            <input
                                                className="w-full bg-[#1a0c0c] border border-border-dark rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-white/20 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm"
                                                placeholder="+1 (555) 000-0000"
                                                type="tel"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-medium text-white/70 mb-1 ml-1">Preferred Date</label>
                                        <div className="relative">
                                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-white/40">
                                                <span className="material-symbols-outlined text-[18px]">calendar_today</span>
                                            </span>
                                            <input
                                                className="w-full bg-[#1a0c0c] border border-border-dark rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-white/20 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm [color-scheme:dark]"
                                                type="date"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <button
                                        className="w-full mt-4 flex items-center justify-center gap-2 bg-primary hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg transition-all transform active:scale-[0.98] shadow-lg shadow-primary/20"
                                        type="submit"
                                    >
                                        <span>Book Appointment</span>
                                        <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                                    </button>
                                    <p className="text-center text-xs text-white/40 mt-3">
                                        No commitment required. Our concierge will confirm availability.
                                    </p>
                                </form>
                            </div>

                            {/* Dealer Contact Mini Card */}
                            <div className="bg-surface-dark rounded-xl p-4 border border-border-dark flex items-center gap-4">
                                <div className="size-12 rounded-full overflow-hidden bg-gray-700 shrink-0">
                                    <img
                                        alt="Sales Agent"
                                        className="w-full h-full object-cover"
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDd9K87YAdzHl3hn-CzNpFI1TQ1Xx93uKLDKP-2S9O9bfFpaGIAsJyFlGgoRzGiLBHjuu5fnGS9HkqqltyPs5_2b2pcOgWr7KC7JumbQVAnX7epfzcOZ1CwpQGZcYyhsLrpyF8S2i-3GcbwLl3OCx2w-vKn-WOPntWnne8A8s-X4Z43m2UdFjg1l72yWr75N_IXE3cO2wNhZZ3pdwfW3iwmIMPrMqPjuZajV2s1DT80Nj6qVyrkpRzSuyJVwlNBojlytwAmPKuOe4s"
                                    />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-bold text-white truncate">Marcus Sterling</p>
                                    <p className="text-xs text-white/50 truncate">Senior Luxury Consultant</p>
                                </div>
                                <button className="size-10 rounded-full bg-[#1a0c0c] border border-border-dark hover:border-primary text-white flex items-center justify-center transition-colors">
                                    <span className="material-symbols-outlined text-[20px]">chat</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Comparison Section */}
                <div className="mt-20 pt-10 border-t border-border-dark">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-bold text-white">Compare Similar Models</h2>
                        <a className="text-primary hover:text-white transition-colors text-sm font-medium flex items-center gap-1" href="/">
                            View Inventory <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                        </a>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            {
                                name: 'Bentley Continental GT',
                                year: '2023 • 4.0L V8',
                                price: '$210,000',
                                acceleration: '3.9s',
                                hp: '542',
                                image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEjX05gYtS0YGA7Xklcb64KlZrEidL7H5gp1esHFctx5k2kGiIeOJkqpT_-sT4fTyTrAqWOWqDYLloCTjcwnlO4pPiySNt7z8W7L2k8Zp-DqPVfbWWfURdQmizr6B59wyPkzVjardTkCksj7DgRD8H4AMIaWvwEFSfZMCD_38DaEn4miKvQu05HmTJ4DONoiZq-upfnKm3UwHanZLwkM1FLjTUpsw764dG5MV_gpiU1C8fRweIhzTvKEE75KvJzkuE67tZx-fxKrc'
                            },
                            {
                                name: 'Aston Martin DBS',
                                year: '2024 • 5.2L V12',
                                price: '$315,000',
                                acceleration: '3.4s',
                                hp: '715',
                                image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDAzG6CYx0_6uIfrYrL5xdm_YCCFv2o0YPdgM1jkUoPO_9c9GqGfUK7_7k8ScEM0QJsstjclv75OgxcQQ4_WFWcGeu5grux267ih55lljLBdkS9VVB2nz4nxBut1E2_nKLdgmHegjzUhaVtRdZuH_qF7FVu-llhxgiQ2BMiRuIQMAleUK7y_fr9wk_xLkJTxgprMDvs2PielYYPq4mCsqgWCTEjHTSVwfs9JXeatZMolaVmnweQUsMYgOzvOckOkcLLfHH7mkWjYiE'
                            },
                            {
                                name: 'Rolls-Royce Phantom',
                                year: '2022 • 6.75L V12',
                                price: '$450,000',
                                acceleration: '5.1s',
                                hp: '563',
                                image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAc9Ima5jjdn4CEvqsv7fYgCQ_cEB-8N4eDMxXrOH6IQeqBzsdykiP8dnU74lGmkG4WBCrUp76swt1U4KIx98LyKygqRMZwFMDX8YZyDXt4m3FLcmnLcBbDjrhTew7vHFynE4Jba6XV2iGIvE-3GH0VZVfOLSx-gWkmnucN5az1FX9KdahjqpYVzB9bDIQGFk82-4T3y-WDpnJ3vnQ-ZXi5Ov1x4iYVrbFzmPQCrxWBz4tCliYv7YCbyMB_XkEbGJWkUYe2RsuNAds'
                            }
                        ].map((car, idx) => (
                            <div key={idx} className="group bg-surface-dark rounded-xl overflow-hidden border border-border-dark hover:border-primary/40 transition-all hover:shadow-xl hover:shadow-primary/5">
                                <div className="aspect-[16/9] overflow-hidden relative">
                                    <img
                                        alt={car.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        src={car.image}
                                    />
                                    <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-white">
                                        {car.price}
                                    </div>
                                </div>
                                <div className="p-5">
                                    <h4 className="text-lg font-bold text-white mb-1">{car.name}</h4>
                                    <p className="text-xs text-white/50 mb-4">{car.year}</p>
                                    <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm mb-4">
                                        <div className="flex justify-between border-b border-border-dark pb-1">
                                            <span className="text-white/40">0-60</span>
                                            <span className="text-white">{car.acceleration}</span>
                                        </div>
                                        <div className="flex justify-between border-b border-border-dark pb-1">
                                            <span className="text-white/40">HP</span>
                                            <span className="text-white">{car.hp}</span>
                                        </div>
                                    </div>
                                    <button className="w-full py-2 rounded border border-border-dark text-white/80 hover:bg-white hover:text-black hover:border-white transition-colors text-sm font-bold">
                                        View Details
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    )
}

export default CarDetails
