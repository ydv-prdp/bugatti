"use client";

import { useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import clsx from "clsx";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 50);
    });

    return (
        <nav
            className={clsx(
                "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-500",
                isScrolled ? "glass bg-black-pearl/80" : "bg-transparent"
            )}
        >
            <div className="text-2xl font-bold tracking-widest uppercase font-orbitron text-white">
                Bugatti
            </div>
            <button className="px-6 py-2 border border-white/20 text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-colors duration-300 font-orbitron">
                Inquire
            </button>
        </nav>
    );
}
