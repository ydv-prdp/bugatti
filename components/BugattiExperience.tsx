"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import { carData } from "@/data/carData";

interface BugattiExperienceProps {
    scrollYProgress: MotionValue<number>;
}

export default function BugattiExperience({ scrollYProgress }: BugattiExperienceProps) {
    // Checkpoints
    // 0 - 0.33: Hero
    // 0.33 - 0.66: Design
    // 0.66 - 1.0: Engine

    // Hero Animations
    const heroOpacity = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 1, 0]);
    const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

    // Design Animations
    const designOpacity = useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.7], [0, 1, 1, 0]);
    const designY = useTransform(scrollYProgress, [0.3, 0.4], [50, 0]);

    // Engine Animations
    const engineOpacity = useTransform(scrollYProgress, [0.65, 0.75, 1], [0, 1, 1]);
    const engineX = useTransform(scrollYProgress, [0.65, 0.75], [50, 0]);

    return (
        <div className="pointer-events-none fixed inset-0 z-10 flex flex-col justify-center px-8 md:px-20">

            {/* PHASE 1: HERO */}
            <motion.div style={{ opacity: heroOpacity, y: heroY }} className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <h1 className="text-6xl md:text-9xl font-black font-orbitron tracking-tighter uppercase mb-4 overflow-hidden">
                    <span className="block text-stroke text-transparent stroke-white" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.5)" }}>
                        {carData.hero.title}
                    </span>
                </h1>
                <p className="text-xl md:text-2xl text-bugatti-gold font-rajdhani mb-8 tracking-[0.5em] uppercase">{carData.hero.price}</p>
                <div className="inline-block border border-white/30 px-10 py-4 bg-black/40 backdrop-blur-md hover:bg-white hover:text-black transition-all duration-300 cursor-pointer group">
                    <span className="font-orbitron tracking-widest text-sm uppercase">{carData.hero.cta}</span>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    style={{ opacity: heroOpacity }}
                    className="absolute bottom-10 flex flex-col items-center gap-4"
                >
                    <span className="text-[10px] tracking-[0.3em] text-white/50 uppercase font-orbitron">Scroll to Explore</span>
                    <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent relative overflow-hidden">
                        <motion.div
                            animate={{ y: [0, 48] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute top-0 w-full h-1/2 bg-white"
                        />
                    </div>
                </motion.div>
            </motion.div>

            {/* PHASE 2: DESIGN */}
            <motion.div style={{ opacity: designOpacity, y: designY }} className="absolute inset-0 flex items-center justify-start pointer-events-none">
                <div className="max-w-2xl pl-10 md:pl-20 relative">
                    {/* Decorative Corner */}
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-bugatti-gold md:left-10" />

                    <div className="border-l border-white/20 pl-8 py-4 bg-gradient-to-r from-black/80 to-transparent backdrop-blur-sm">
                        <motion.h2
                            initial={{ x: -20 }}
                            whileInView={{ x: 0 }}
                            className="text-4xl md:text-7xl font-orbitron uppercase mb-2 text-white font-bold tracking-tighter"
                        >
                            {carData.design.title}
                        </motion.h2>
                        <h3 className="text-sm md:text-lg text-bugatti-gold tracking-[0.4em] uppercase mb-6 font-orbitron">
                            {carData.design.subtitle}
                        </h3>
                        <p className="text-base md:text-xl font-rajdhani leading-relaxed text-gray-300 max-w-lg">
                            {carData.design.description}
                        </p>
                    </div>
                </div>
            </motion.div>

            {/* PHASE 3: ENGINE */}
            <motion.div style={{ opacity: engineOpacity, x: engineX }} className="absolute inset-0 flex items-center justify-end pointer-events-none">
                <div className="max-w-xl pr-10 md:pr-20 text-right relative">
                    {/* Decorative Corner */}
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-bugatti-gold md:right-10" />

                    <div className="border-r border-white/20 pr-8 py-4 bg-gradient-to-l from-black/80 to-transparent backdrop-blur-sm">
                        <h2 className="text-4xl md:text-7xl font-orbitron uppercase mb-10 text-white font-bold tracking-tighter">
                            {carData.engine.title}
                        </h2>
                        <div className="grid grid-cols-1 gap-8">
                            {carData.engine.specs.map((spec, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex flex-col items-end"
                                >
                                    <span className="text-[10px] text-bugatti-gold uppercase tracking-[0.3em] font-orbitron mb-1">{spec.label}</span>
                                    <span className="text-3xl md:text-5xl font-orbitron text-white font-light tracking-tight">{spec.value}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Global Indicators */}
            <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-2">
                {/* Could add scroll indicators here */}
            </div>

        </div>
    );
}
