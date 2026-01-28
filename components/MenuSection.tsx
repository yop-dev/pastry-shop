"use client";

export default function MenuSection() {
    const products = [
        {
            name: "The Sovereign Croissant",
            price: "€8.00",
            description: "A week-long fermentation process yields a honeycomb interior so perfect, it’s almost a shame to eat it.",
        },
        {
            name: "Obsidian Pain au Chocolat",
            price: "€9.50",
            description: "Infused with activated charcoal and filled with single-origin 70% dark Venezuelan chocolate.",
        },
        {
            name: "Gold Leaf Brioche",
            price: "€12.00",
            description: "Rich, eggy dough topped with edible 24k gold flakes and Madagascar vanilla bean glaze.",
        }
    ];

    return (
        <section className="py-32 px-6 bg-obsidian relative z-10 border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl md:text-6xl font-serif text-white mb-20 text-center tracking-tight">
                    Curated <span className="text-gold italic">Selections</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {products.map((item, idx) => (
                        <div key={idx} className="group relative">
                            <div className="aspect-[4/5] bg-neutral-900 mb-8 overflow-hidden relative border border-white/5 transition-colors duration-500 group-hover:border-gold/30">
                                {/* Product Image */}
                                {(() => {
                                    const images = [
                                        "/images/croissant.png",
                                        "/images/pain-au-chocolat.png",
                                        "/images/brioche.png"
                                    ];

                                    return (
                                        <>
                                            <img
                                                src={images[idx]}
                                                alt={item.name}
                                                onError={(e) => {
                                                    e.currentTarget.style.display = 'none';
                                                    e.currentTarget.nextElementSibling?.classList.remove('hidden');
                                                }}
                                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                            />
                                            {/* Fallback Gradient */}
                                            <div className="hidden absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-800 to-black opacity-50 group-hover:scale-105 transition-transform duration-700 ease-out"></div>
                                        </>
                                    );
                                })()}
                                <div className="absolute inset-0 flex items-center justify-center text-white/10 font-serif text-9xl select-none group-hover:text-gold/10 transition-colors pointer-events-none">
                                    {idx + 1}
                                </div>
                            </div>

                            <div className="space-y-4 text-center">
                                <h3 className="text-2xl font-serif text-white group-hover:text-gold transition-colors duration-300">
                                    {item.name}
                                </h3>
                                <p className="text-gold font-mono text-sm tracking-widest">{item.price}</p>
                                <p className="text-gray-400 font-sans font-light leading-relaxed max-w-xs mx-auto">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
