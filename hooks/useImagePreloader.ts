"use client";

import { useEffect, useState } from "react";

export function useImagePreloader(frameCount: number, basePath: string = "/frames/ezgif-frame-") {
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [progress, setProgress] = useState(0);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        let loadedCount = 0;
        const imgArray: HTMLImageElement[] = [];

        const loadImages = async () => {
            for (let i = 1; i <= frameCount; i++) {
                const img = new Image();
                // Pad with zeros to 3 digits
                const curFrame = i.toString().padStart(3, "0");
                img.src = `${basePath}${curFrame}.jpg`;

                img.onload = () => {
                    loadedCount++;
                    setProgress(Math.round((loadedCount / frameCount) * 100));
                    if (loadedCount === frameCount) {
                        setLoaded(true);
                    }
                };

                // Push even if not loaded yet, so we have the slot
                imgArray.push(img);
            }
            setImages(imgArray);
        };

        loadImages();
    }, [frameCount, basePath]);

    return { images, progress, loaded };
}
