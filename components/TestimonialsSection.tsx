"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";

const testimonials = [
    {
        quote: "This isn't just bread. It's a religious experience wrapped in butter and silence.",
        author: "James Beard Foundation"
    },
    {
        quote: "A masterclass in pastry. The lamination is less baking, more engineering.",
        author: "Michelin Guide"
    },
    {
        quote: "The most fashionable carb in the city. Arrive at 5 AM or leave empty-handed.",
        author: "Vogue Paris"
    }
];

export default function TestimonialsSection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const quoteRef = useRef<HTMLParagraphElement>(null);
    const citeRef = useRef<HTMLElement>(null);

    const changeSlide = (index: number) => {
        if (index === activeIndex) return;

        // Animate Out
        gsap.to([quoteRef.current, citeRef.current], {
            y: -20,
            opacity: 0,
            duration: 0.3,
            stagger: 0.1,
            onComplete: () => {
                setActiveIndex(index);
                // Animate In
                gsap.fromTo([quoteRef.current, citeRef.current],
                    { y: 20, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power2.out" }
                );
            }
        });
    };

    // Auto-scroll loop
    useEffect(() => {
        const timer = setTimeout(() => {
            const nextIndex = (activeIndex + 1) % testimonials.length;
            changeSlide(nextIndex);
        }, 5000); // 5 seconds display time

        return () => clearTimeout(timer);
    }, [activeIndex]);

    return (
        <section className="py-32 bg-obsidian relative z-10 border-t border-white/5 overflow-hidden">
            <div className="max-w-4xl mx-auto px-6 text-center">
                <div className="mb-12">
                    <span className="text-gold text-xs tracking-[0.3em] uppercase">The Critics</span>
                </div>

                <div className="min-h-[300px] flex flex-col justify-center">
                    <blockquote className="relative">
                        <p ref={quoteRef} className="text-3xl md:text-5xl font-serif text-white/90 leading-tight italic">
                            "{testimonials[activeIndex].quote}"
                        </p>
                        <footer className="mt-12">
                            <cite ref={citeRef} className="not-italic text-lg font-sans text-gray-400">
                                — {testimonials[activeIndex].author}
                            </cite>
                        </footer>
                    </blockquote>
                </div>

                <div className="mt-12 flex justify-center gap-4">
                    {testimonials.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => changeSlide(idx)}
                            className={`h-1 transition-all duration-300 ${idx === activeIndex ? 'w-12 bg-gold' : 'w-2 bg-gray-800 hover:bg-gray-600'}`}
                            aria-label={`Go to slide ${idx + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
