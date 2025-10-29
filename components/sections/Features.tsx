'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/Container';
import { Section } from '@/components/Section';
import { fadeInUp } from '@/lib/animations';

const features = [
  {
    icon: '🧠',
    title: 'Context-Aware Writing',
    description: 'Your assistant remembers your tone and projects.',
  },
  {
    icon: '⚡',
    title: 'Lightning Speed',
    description: 'Instant drafts, plans, and summaries with zero lag.',
  },
  {
    icon: '🔒',
    title: 'Private by Design',
    description: 'Your data stays local. Always.',
  },
];

export function Features() {
  return (
    <Section id="features" className="bg-black">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            What Makes NeuroLens{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Different
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{
                y: -10,
                scale: 1.02,
              }}
              className="glass rounded-2xl p-8 hover:shadow-2xl hover:shadow-cyan-500/20 transition-shadow duration-300"
            >
              <div className="text-5xl mb-6">{feature.icon}</div>
              <h3 className="text-2xl font-semibold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-400 text-lg">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
