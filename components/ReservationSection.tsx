export default function ReservationSection() {
    return (
        <section id="reservation" className="py-32 px-6 bg-obsidian relative z-10 border-t border-white/5">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20">

                <div className="flex-1 space-y-8">
                    <h2 className="text-4xl md:text-7xl font-serif text-white leading-none">
                        Secure Your <br />
                        <span className="text-gold italic">Daily Batch</span>
                    </h2>
                    <p className="text-gray-400 max-w-md font-light leading-relaxed">
                        Our ovens fire at 4:00 AM. By 8:00 AM, the shelves are often empty.
                        Reserve your selection in advance to guarantee the crunch.
                    </p>
                </div>

                <div className="flex-1 bg-white/5 p-12 rounded-sm border border-white/5 backdrop-blur-sm">
                    <form className="space-y-12">
                        <div className="space-y-8">
                            <div className="relative group">
                                <input
                                    type="text"
                                    id="name"
                                    className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-gold transition-colors font-serif text-xl placeholder-transparent peer cursor-none-target"
                                    placeholder="Name"
                                />
                                <label
                                    htmlFor="name"
                                    className="absolute left-0 top-4 text-gray-500 transition-all duration-300 pointer-events-none peer-focus:-top-4 peer-focus:text-xs peer-focus:text-gold peer-placeholder-shown:top-4 peer-placeholder-shown:text-xl peer-placeholder-shown:text-gray-500 scale-100 peer-focus:scale-100 origin-left"
                                >
                                    Full Name
                                </label>
                            </div>

                            <div className="relative group">
                                <input
                                    type="email"
                                    id="email"
                                    className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-gold transition-colors font-serif text-xl placeholder-transparent peer cursor-none-target"
                                    placeholder="Email"
                                />
                                <label
                                    htmlFor="email"
                                    className="absolute left-0 top-4 text-gray-500 transition-all duration-300 pointer-events-none peer-focus:-top-4 peer-focus:text-xs peer-focus:text-gold peer-placeholder-shown:top-4 peer-placeholder-shown:text-xl peer-placeholder-shown:text-gray-500 scale-100 peer-focus:scale-100 origin-left"
                                >
                                    Email Address
                                </label>
                            </div>

                            <div className="flex gap-8">
                                <div className="relative group flex-1">
                                    <input
                                        type="date"
                                        id="date"
                                        className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-gold transition-colors font-sans text-xl placeholder-transparent peer cursor-none-target dark:[color-scheme:dark]"
                                    />
                                    <label
                                        htmlFor="date"
                                        className="absolute left-0 -top-4 text-xs text-gold pointer-events-none"
                                    >
                                        Date
                                    </label>
                                </div>
                                <div className="relative group flex-1">
                                    <select
                                        id="guests"
                                        className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-gold transition-colors font-sans text-xl cursor-none-target [&>option]:bg-obsidian"
                                    >
                                        <option>Pack of 2</option>
                                        <option>Pack of 4</option>
                                        <option>The Dozen</option>
                                    </select>
                                    <label
                                        htmlFor="guests"
                                        className="absolute left-0 -top-4 text-xs text-gold pointer-events-none"
                                    >
                                        Quantity
                                    </label>
                                </div>
                            </div>
                        </div>

                        <button type="button" className="w-full py-6 bg-gold text-obsidian font-bold tracking-[0.2em] uppercase hover:bg-white transition-colors duration-500 cursor-none-target">
                            Confirm Reservation
                        </button>
                    </form>
                </div>

            </div>
        </section>
    );
}
