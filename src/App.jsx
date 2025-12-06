import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import Scene from './components/Scene';
import VoiceInterface from './components/VoiceInterface';
import { motion } from 'framer-motion';
import momoImg from './assets/momo.jpg';
import jenImg from "./assets/jen.jpg";      
import emiImg from "./assets/emi.jpg";       
import soenkeImg from "./assets/soenke.jpg"; 

function App() {
  const [activeFounder, setActiveFounder] = useState(null);

  const founders = [
    { id: 'mømø', name: 'mømø', role: 'Architect', image: momoImg },
    { id: 'Jen', name: 'Jen', role: 'Sustainability Lead', image: jenImg },
    { id: 'Emi', name: 'Emi', role: 'Healing Arts Lead', image: emiImg },
    { id: 'Sönke', name: 'Sönke', role: 'Cultural Programming Lead', image: soenkeImg },
  ];

  return (
    <div className="relative w-full h-screen bg-[#E3E0D6] text-black overflow-y-scroll snap-y snap-mandatory no-scrollbar">
    {/* --- NOISE FILTER --- */}
      <div className="noise-overlay" />

      {/* --- MENU (Fixed) --- */}
      <nav className="fixed top-0 left-0 w-full p-6 md:p-8 flex justify-between items-start z-40 pointer-events-none mix-blend-difference text-[#E3E0D6]">
        <div className="text-xl font-bold tracking-widest uppercase pointer-events-auto cursor-pointer">
          ARTERIOR
        </div>
        <div className="flex gap-4 md:gap-8 text-xs md:text-sm font-medium uppercase tracking-widest pointer-events-auto">
          <a href="#" className="hover:line-through">About</a>
          <a href="#" className="hover:line-through">Contact</a>
        </div>
      </nav>

      {/* --- 3D HINTERGRUND (Fixed) --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>

      {/* --- PAGE 1: HERO --- */}
      <section className="relative w-full h-screen snap-start flex flex-col justify-center items-center z-10 px-4">
        <h1 className="text-5xl md:text-8xl lg:text-7xl font-bold text-center tracking-tighter leading-none opacity-90 mix-blend-multiply">
          A NEW STATE OF THE ART
        </h1>
        <p className="mt-8 font-mono text-xs md:text-sm tracking-widest uppercase text-center text-black font-bold text-shadow-light bg-white bg-opacity-20 px-6 py-3 rounded-lg">
          developing a new frontier of cultural immersion
        </p>
        
        <div className="absolute bottom-20 border border-black px-8 py-2 rounded-full font-mono text-xs uppercase cursor-pointer hover:bg-black hover:text-[#E3E0D6] transition-colors">
            Explore
        </div>
      </section>

      {/* --- PAGE 2: MISSION --- */}
      <section className="relative w-full h-screen snap-start flex items-center z-10 px-8 md:px-20 bg-[#E3E0D6]/50 backdrop-blur-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-12 items-center">
          <div>
            <h2 className="text-5xl md:text-8xl font-bold uppercase leading-none tracking-tighter mix-blend-multiply">
              Arterior's <br/> Mission
            </h2>
          </div>
          <div className="flex flex-col justify-center font-mono text-sm space-y-8 max-w-md">
            <p>We are building the blueprint for immersive space design, fusing human creativity & practice.</p>
            <p>Reimagining communal space design & art culture.</p>
            <button className="w-fit border border-black px-6 py-3 rounded-full hover:bg-black hover:text-[#E3E0D6] transition-all uppercase tracking-widest text-xs font-bold text-black">
              meet io
            </button>
          </div>
        </div>
      </section>

      {/* --- PAGE 3: FOUNDERS --- */}
      <section className="relative w-full h-screen snap-start flex flex-col justify-center items-center z-10 px-4">
        <div className="uppercase tracking-widest text-xl font-bold mb-12">Follow Our Story</div>

        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
          {founders.map((founder) => (
            <motion.div 
              key={founder.id}
              whileHover={{ scale: 1.05 }}
              className="relative group cursor-pointer"
              onClick={() => setActiveFounder(founder.name)}
            >
              <div className="w-32 h-32 md:w-56 md:h-56 rounded-full bg-black overflow-hidden relative border border-black/10 shadow-xl flex items-center justify-center">
                <img 
                  src={founder.image} 
                  alt={founder.name} 
                  className="absolute inset-0 w-full h-full object-cover z-0" 
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-black via-[#1a1a1a] to-[#333] opacity-40" />
                <span className="relative z-10 text-[#E3E0D6] font-mono text-lg uppercase opacity-80 group-hover:opacity-100 transition-opacity text-center">
                  {founder.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- FOOTER --- */}
      <section className="relative w-full h-[50vh] snap-start bg-[#dcd8cf] flex items-center justify-between px-8 md:px-20 border-t border-black/10 z-10 font-mono text-xs md:text-sm uppercase">
          <div>
            <h3 className="text-4xl md:text-6xl font-sans font-bold mb-4 tracking-tighter">ARTERIOR</h3>
            <p className="opacity-60">art & intelligence</p>
          </div>
          <div className="text-right space-y-2 opacity-80">
            <p>Leibnizstraße 2</p>
            <p>hej@arterior.world</p>
          </div>
      </section>

      <VoiceInterface founderName={activeFounder} isActive={!!activeFounder} />
    </div>
  );
}

export default App;