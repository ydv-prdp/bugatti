"use client";

import { useRef, useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import BugattiScrollCanvas from "@/components/BugattiScrollCanvas";
import BugattiExperience from "@/components/BugattiExperience";
import { useScroll, motion } from "framer-motion";
import { carData } from "@/data/carData";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-bugatti-black min-h-screen">
      <Navbar />

      {/* SCROLL SEQUENCE (Locked for 600vh) */}
      <section ref={containerRef} className="h-[600vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {isMounted && (
            <>
              <BugattiScrollCanvas
                scrollYProgress={scrollYProgress}
                totalFrames={240}
                imageFolderPath="/bugatti-frames"
              />
              <BugattiExperience scrollYProgress={scrollYProgress} />
            </>
          )}
        </div>
      </section>

      {/* REST OF SITE */}
      <div className="relative z-20 bg-bugatti-black border-t border-white/10">
        <SpecsGrid />
        <Features />
        <Footer />
      </div>
    </main>
  );
}

function SpecsGrid() {
  return (
    <section className="py-32 px-6 border-b border-white/5 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-bugatti-gold/5 blur-[150px] -z-10" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <span className="text-bugatti-gold font-orbitron text-xs tracking-[0.5em] uppercase mb-4 block">Information</span>
          <h3 className="text-4xl md:text-5xl font-orbitron uppercase text-white font-bold tracking-tighter">Technical DNA</h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10">
          {carData.engine.specs.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-12 bg-bugatti-black group hover:bg-white/5 transition-all duration-500"
            >
              <h4 className="text-bugatti-gold text-xs uppercase mb-4 tracking-widest font-orbitron opacity-50 group-hover:opacity-100 transition-opacity">{s.label}</h4>
              <p className="text-3xl font-orbitron tracking-tight font-light">{s.value}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Features() {
  return (
    <section className="py-32 px-6 bg-black relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-20">
        {carData.features.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <span className="text-6xl font-orbitron text-white/5 absolute -top-10 -left-4 font-black">0{i + 1}</span>
            <h3 className="text-2xl font-orbitron text-white mb-6 uppercase tracking-tight relative z-10 border-b border-bugatti-gold/30 pb-4 inline-block">{f.title}</h3>
            <p className="text-gray-400 font-rajdhani leading-relaxed text-lg">
              {f.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="py-20 border-t border-white/10 bg-bugatti-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="text-3xl font-orbitron font-black tracking-tighter">BU<span className="text-bugatti-gold">GATTI</span></div>

        <div className="flex gap-10 text-[10px] tracking-[0.3em] font-orbitron text-white/40 uppercase">
          <a href="#" className="hover:text-white transition-colors">Legal</a>
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Cookies</a>
        </div>

        <div className="text-right text-[10px] tracking-[0.2em] font-rajdhani text-white/30">
          <p>© 2026 BUGATTI AUTOMOBILES S.A.S.</p>
          <p className="mt-1 uppercase">Designed for Excellence.</p>
        </div>
      </div>
    </footer>
  )
}
