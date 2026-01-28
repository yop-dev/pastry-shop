"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useImagePreloader } from "@/hooks/useImagePreloader";
import CanvasRenderer from "./CanvasRenderer";
import TextOverlay from "./TextOverlay";
import LoadingScreen from "./LoadingScreen";

export default function ScrollyTellingContainer() {
    const containerRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLDivElement>(null);

    // 203 frames as found in directory
    const frameCount = 203;
    const { images, progress, loaded } = useImagePreloader(frameCount);

    const [currentFrame, setCurrentFrame] = useState(0);
    const [timerFinished, setTimerFinished] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setTimerFinished(true);
        }, 2000); // Enforce 2 second minimum load time

        return () => clearTimeout(timer);
    }, []);

    const isReady = loaded && timerFinished;

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        if (!isReady) return;

        const ctx = gsap.context(() => {
            // Create a dummy object to tween
            const obj = { frame: 0 };

            ScrollTrigger.create({
                trigger: triggerRef.current,
                start: "top top",
                end: "bottom bottom", // Scroll for 400vh
                scrub: 1.5, // Butter smooth
                onUpdate: (self) => {
                    const frameIndex = Math.min(
                        frameCount - 1,
                        Math.round(self.progress * (frameCount - 1))
                    );
                    setCurrentFrame(frameIndex);
                },
            });
        }, containerRef);

        return () => ctx.revert();
    }, [isReady, frameCount]);

    if (!isReady) {
        // Show 100% if loaded but waiting for timer
        const displayProgress = loaded ? 100 : progress;
        return <LoadingScreen progress={displayProgress} />;
    }

    return (
        <div ref={containerRef} className="relative bg-obsidian text-white">
            {/* 
        This is the sticky container. 
        It stays fixed while we scroll through the height of the parent.
      */}
            <div className="h-[500vh]" ref={triggerRef}>
                <div className="sticky top-0 h-screen w-full overflow-hidden">
                    <CanvasRenderer images={images} frameIndex={currentFrame} />
                    <TextOverlay progress={currentFrame / frameCount} />
                </div>
            </div>

            {/* Footer / Subsequent content could go here */}

        </div>
    );
}
