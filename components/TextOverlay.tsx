"use client";

interface TextOverlayProps {
    progress: number;
}

const beats = [
    {
        id: "beat-a",
        start: 0,
        end: 0.20,
        title: "THE PERFECT LAMINATION",
        subtitle: "81 layers of grass-fed butter and obsessive precision.",
        position: "bottom-center",
    },
    {
        id: "beat-b",
        start: 0.25,
        end: 0.45,
        title: "THE HONEYCOMB",
        subtitle: "Air, heat, and time creating the ultimate architectural crunch.",
        position: "center-left",
    },
    {
        id: "beat-c",
        start: 0.50,
        end: 0.70,
        title: "24K CRUMB",
        subtitle: "Finished with hand-harvested Sel de Guérande and edible gold.",
        position: "center-right",
    },
    {
        id: "beat-d",
        start: 0.75,
        end: 1.0,
        title: "EXPERIENCE THE CRUNCH",
        subtitle: "Freshly baked at 5:00 AM. Daily.",
        cta: "Reserve Your Batch",
        position: "bottom-center",
    },
];

export default function TextOverlay({ progress }: TextOverlayProps) {

    const scrollToReservation = () => {
        const el = document.getElementById('reservation');
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="w-full h-full relative pointer-events-none p-6 md:p-20">

            {beats.map((beat) => {
                const isActive = progress >= beat.start && progress <= beat.end;

                let containerClass = "absolute inset-0 flex flex-col justify-end items-center pb-32 text-center transition-opacity duration-700"; // default bottom-center

                if (beat.position === 'center-left') {
                    containerClass = "absolute inset-0 flex flex-col justify-center items-start pl-10 md:pl-32 text-left transition-opacity duration-700";
                } else if (beat.position === 'center-right') {
                    containerClass = "absolute inset-0 flex flex-col justify-center items-end pr-10 md:pr-32 text-right transition-opacity duration-700";
                } else if (beat.position === 'bottom-center') {
                    containerClass = "absolute inset-0 flex flex-col justify-end items-center pb-20 md:pb-32 text-center transition-opacity duration-700";
                }

                const isFinalBeat = beat.id === 'beat-d';

                return (
                    <div
                        key={beat.id}
                        className={containerClass}
                        style={{ opacity: isActive ? 1 : 0, pointerEvents: isActive ? 'auto' : 'none' }}
                    >
                        {/* Gradient Scrim for Final Beat */}
                        {isFinalBeat && (
                            <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-obsidian via-obsidian/60 to-transparent pointer-events-none" />
                        )}

                        <div className="space-y-4 max-w-2xl relative z-10 px-4">
                            <h2 className="text-5xl md:text-7xl font-serif text-white tracking-wider drop-shadow-xl shadow-black">{beat.title}</h2>
                            <p className="text-xl text-gray-200 font-sans font-medium drop-shadow-md shadow-black">{beat.subtitle}</p>
                            {beat.cta && (
                                <button
                                    onClick={scrollToReservation}
                                    className="mt-8 px-8 py-3 bg-gold text-obsidian font-bold tracking-widest hover:bg-white transition-colors duration-300 pointer-events-auto cursor-none-target shadow-xl shadow-black/50"
                                >
                                    {beat.cta}
                                </button>
                            )}
                        </div>
                    </div>
                );
            })}

            {/* Scroll Indicator at start */}
            <div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 text-sm tracking-widest transition-opacity duration-500"
                style={{ opacity: progress < 0.1 ? 1 : 0 }}
            >
                SCROLL TO EXPLORE
            </div>

        </div>
    );
}
