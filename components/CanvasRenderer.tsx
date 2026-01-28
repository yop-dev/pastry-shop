"use client";

import { useEffect, useRef } from "react";

interface CanvasRendererProps {
    images: HTMLImageElement[];
    frameIndex: number;
}

export default function CanvasRenderer({ images, frameIndex }: CanvasRendererProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // Initial Resize & Redraw on index change
    // Initial Resize & Redraw on index change
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const updateSize = () => {
            // Handle High DPI screens
            const dpr = window.devicePixelRatio || 1;
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;

            // Force CSS size to match window size exactly
            canvas.style.width = `${window.innerWidth}px`;
            canvas.style.height = `${window.innerHeight}px`;

            const ctx = canvas.getContext("2d");
            if (ctx) ctx.scale(dpr, dpr);

            renderFrame();
        };

        const renderFrame = () => {
            if (!canvas || images.length === 0) return;
            const ctx = canvas.getContext("2d");
            if (!ctx) return;

            // Clamp index
            const idx = Math.max(0, Math.min(Math.round(frameIndex), images.length - 1));
            const img = images[idx];

            if (!img || !img.complete) return;

            // Use logical dimensions since we scaled the context
            const w = window.innerWidth;
            const h = window.innerHeight;

            const imgW = img.naturalWidth;
            const imgH = img.naturalHeight;

            // Calculate "cover" scale
            const scale = Math.max(w / imgW, h / imgH);
            const nw = imgW * scale;
            const nh = imgH * scale;
            const x = (w - nw) / 2;
            const y = (h - nh) / 2;

            // Clear is based on logical pixels now due to scale
            ctx.clearRect(0, 0, w, h);
            ctx.drawImage(img, x, y, nw, nh);
        };

        window.addEventListener("resize", updateSize);

        // Initial size
        updateSize();

        return () => window.removeEventListener("resize", updateSize);
    }, [images, frameIndex]);

    return (
        <canvas
            ref={canvasRef}
            className="fixed top-0 left-0 w-full h-full object-cover pointer-events-none z-0"
        />
    );
}
