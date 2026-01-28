"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const followerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Initial hide until mouse move
        gsap.set(cursorRef.current, { xPercent: -50, yPercent: -50, scale: 0 });
        gsap.set(followerRef.current, { xPercent: -50, yPercent: -50, scale: 0 });

        const moveCursor = (e: MouseEvent) => {
            gsap.to(cursorRef.current, {
                x: e.clientX,
                y: e.clientY,
                scale: 1,
                duration: 0.1,
                ease: "power2.out",
            });
            gsap.to(followerRef.current, {
                x: e.clientX,
                y: e.clientY,
                scale: 1, // Default scale, will be overridden by hover check
                duration: 0.4,
                ease: "power2.out",
            });
        };

        let isHovering = false;

        const checkHover = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            // Check if target or parent has special class
            const hoverable = target.closest("a, button, .cursor-none-target");

            if (hoverable && !isHovering) {
                isHovering = true;
                gsap.to(followerRef.current, {
                    scale: 3,
                    backgroundColor: "rgba(212, 175, 55, 0.2)",
                    borderColor: "rgba(212, 175, 55, 0)",
                    duration: 0.3
                });
            } else if (!hoverable && isHovering) {
                isHovering = false;
                gsap.to(followerRef.current, {
                    scale: 1,
                    backgroundColor: "transparent",
                    borderColor: "rgba(255,255,255,0.5)",
                    duration: 0.3
                });
            }
        };

        window.addEventListener("mousemove", moveCursor);
        window.addEventListener("mouseover", checkHover);
        window.addEventListener("mouseout", checkHover);

        return () => {
            window.removeEventListener("mousemove", moveCursor);
            window.removeEventListener("mouseover", checkHover);
            window.removeEventListener("mouseout", checkHover);
        };
    }, []);

    return (
        <>
            <div
                ref={followerRef}
                className="fixed top-0 left-0 w-10 h-10 border border-white/50 rounded-full pointer-events-none z-[199]"
            />
            <div
                ref={cursorRef}
                className="fixed top-0 left-0 w-2 h-2 bg-gold rounded-full pointer-events-none z-[200]"
            />
        </>
    );
}
