'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaCode } from 'react-icons/fa';

export default function LoadingScreen({ onComplete }) {
  const [isMobile, setIsMobile] = useState(null);

  useEffect(() => {
    // Detect mobile once on mount
    setIsMobile(window.innerWidth < 768);
  }, []);

  useEffect(() => {
    if (isMobile === null) return; // wait for detection

    // Mobile: skip loading screen instantly
    // Desktop: show for 1.8s so animations are visible
    const delay = isMobile ? 0 : 1800;
    const timer = setTimeout(() => onComplete(), delay);
    return () => clearTimeout(timer);
  }, [isMobile, onComplete]);

  // Don't render anything on mobile — go straight to the site
  if (isMobile === null || isMobile) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-background-dark flex items-center justify-center overflow-hidden"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      {/* Gradient orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute w-[500px] h-[500px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(170,255,199,0.12) 0%, transparent 70%)',
            top: '-15%',
            right: '-5%',
          }}
        />
        <div
          className="absolute w-[400px] h-[400px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(168,85,247,0.12) 0%, transparent 70%)',
            bottom: '-10%',
            left: '-5%',
          }}
        />
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(200,255,46,0.5) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(200,255,46,0.5) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        {/* Logo */}
        <motion.div
          className="mb-8"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        >
          <div className="w-20 h-20 rounded-2xl bg-[#0f0f0f] flex items-center justify-center shadow-2xl shadow-[#c8ff2e]/30 p-2">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <rect x="5" y="10" width="12" height="80" fill="#E31B23" />
              <rect x="17" y="40" width="12" height="20" fill="#FFFFFF" />
              <rect x="29" y="10" width="12" height="80" fill="#0891B2" />
              <rect x="50" y="10" width="12" height="80" fill="#1f1f1f" />
              <polygon points="62,50 95,10 80,10 62,35" fill="#1f1f1f" />
              <polygon points="62,50 95,90 80,90 62,65" fill="#1f1f1f" />
            </svg>
          </div>
        </motion.div>

        {/* Wave */}
        <motion.span
          className="text-5xl mb-4 block"
          animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
        >
          👋
        </motion.span>

        <motion.h1
          className="text-5xl font-bold mb-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <span className="text-gradient">Welcome!</span>
        </motion.h1>

        <motion.p
          className="text-xl text-slate-400 mb-1"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          I&apos;m{' '}
          <span className="text-white font-semibold">Md Azizul Hakim</span>
        </motion.p>

        <motion.p
          className="flex items-center gap-2 text-slate-400"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <FaCode className="text-cyan-400" />
          MERN Stack Developer
        </motion.p>

        {/* Dots */}
        <motion.div
          className="flex gap-2 mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-cyan-400"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </motion.div>
      </div>

      {/* Bottom gradient bar */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#c8ff2e] via-purple-500 to-pink-500"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.4, delay: 0.4 }}
      />
    </motion.div>
  );
}
