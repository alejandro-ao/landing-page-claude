'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/Container';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import Image from 'next/image';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 animated-gradient opacity-50" />

      {/* Floating particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-cyan-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <Container className="relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="flex flex-col items-center text-center"
        >
          {/* Headline */}
          <motion.h1
            variants={fadeInUp}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
          >
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Think Faster.
            </span>
            <br />
            <span className="text-white">Work Smarter.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={fadeInUp}
            className="text-lg sm:text-xl lg:text-2xl text-gray-300 max-w-3xl mb-10"
          >
            NeuroLens supercharges your productivity with AI that learns your
            style — from emails to strategy.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                // Analytics: cta_hero_try_demo
                console.log('CTA clicked: cta_hero_try_demo');
              }}
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg font-semibold text-white glow-button"
            >
              Try the Demo
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border border-white/20 rounded-lg font-semibold text-white hover:bg-white/5 transition-colors"
            >
              Watch Demo Video
            </motion.button>
          </motion.div>

          {/* Dashboard mockup */}
          <motion.div
            variants={fadeInUp}
            whileHover={{
              rotateX: 5,
              rotateY: 5,
              transition: { duration: 0.3 }
            }}
            className="relative w-full max-w-5xl mx-auto"
            style={{ perspective: '1000px' }}
          >
            <div className="glass rounded-2xl p-4 sm:p-8 shadow-2xl">
              <div className="aspect-video bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🧠</div>
                  <div className="text-xl font-semibold text-gray-400">
                    Dashboard Preview
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </Container>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}
