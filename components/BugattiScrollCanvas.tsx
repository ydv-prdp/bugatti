"use client";

import { useEffect, useRef, useState } from "react";
import { MotionValue, useMotionValueEvent } from "framer-motion";

interface BugattiScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
    totalFrames: number;
    imageFolderPath: string;
}

export default function BugattiScrollCanvas({
    scrollYProgress,
    totalFrames,
    imageFolderPath,
}: BugattiScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);
    const currentFrameRef = useRef(0);

    // Preload Images
    useEffect(() => {
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];
            const promises = [];

            for (let i = 1; i <= totalFrames; i++) {
                const promise = new Promise<void>((resolve) => {
                    const img = new Image();
                    // Assuming format ezgif-frames-001.jpg
                    const formattedIndex = i.toString().padStart(3, "0");
                    img.src = `${imageFolderPath}/ezgif-frame-${formattedIndex}.jpg`;
                    img.onload = () => {
                        loadedImages[i - 1] = img;
                        resolve();
                    };
                    img.onerror = () => {
                        console.error(`Failed to load frame ${i}`);
                        resolve(); // Resolve anyway to avoid blocking
                    };
                });
                promises.push(promise);
            }

            await Promise.all(promises);
            setImages(loadedImages);
            setImagesLoaded(true);
        };

        loadImages();
    }, [totalFrames, imageFolderPath]);

    // Draw Frame
    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx || !images[index]) return;

        // Handle High DPI
        const dpr = window.devicePixelRatio || 1;
        const width = canvas.clientWidth * dpr;
        const height = canvas.clientHeight * dpr;

        if (canvas.width !== width || canvas.height !== height) {
            canvas.width = width;
            canvas.height = height;
            ctx.scale(dpr, dpr);
        }

        // Clear and Draw
        ctx.clearRect(0, 0, width, height);

        const img = images[index];

        // Object Fit: Contain Logic
        const canvasRatio = canvas.clientWidth / canvas.clientHeight;
        const imgRatio = img.width / img.height;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (canvasRatio > imgRatio) {
            drawHeight = canvas.clientHeight;
            drawWidth = img.width * (canvas.clientHeight / img.height);
            offsetX = (canvas.clientWidth - drawWidth) / 2;
            offsetY = 0;
        } else {
            drawWidth = canvas.clientWidth;
            drawHeight = img.height * (canvas.clientWidth / img.width);
            offsetX = 0;
            offsetY = (canvas.clientHeight - drawHeight) / 2;
        }

        // Draw with dpr correction? No, ctx 'scale' handles the coordinate system scaling.
        // However, when we set canvas.width = width (which is * dpr), the logical size is canvas.clientWidth.
        // So drawing at offsetX, offsetY (logical) works if we scaled ctx.
        // Wait, if we scaled ctx by dpr, then we should use logical coords.
        // Let's verify:
        // canvas.width is physical pixels.
        // canvas.style.width is logical pixels.
        // ctx.scale(dpr, dpr) makes drawing commands use logical pixels.
        // So renderWidth/height should be based on CLIENT width/height (logical).

        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (!imagesLoaded) return;
        const frameIndex = Math.min(
            totalFrames - 1,
            Math.floor(latest * totalFrames)
        );
        if (frameIndex !== currentFrameRef.current) {
            currentFrameRef.current = frameIndex;
            requestAnimationFrame(() => renderFrame(frameIndex));
        }
    });

    // Initial render when loaded
    useEffect(() => {
        if (imagesLoaded) {
            renderFrame(0);
        }
    }, [imagesLoaded]);

    return (
        <div className="sticky top-0 h-screen w-full bg-black-pearl">
            <canvas
                ref={canvasRef}
                className="h-full w-full object-contain"
                style={{ display: "block" }} // remove inline-block spacing
            />
            {!imagesLoaded && (
                <div className="absolute inset-0 flex items-center justify-center text-bugatti-gold font-orbitron tracking-widest animate-pulse">
                    LOADING ASSETS...
                </div>
            )}
        </div>
    );
}
