'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '@/components/Container';
import { Section } from '@/components/Section';
import { useState } from 'react';

const faqs = [
  {
    question: 'Is my data shared with others?',
    answer:
      'No, your data stays completely private on your device. We never share, sell, or access your personal information.',
  },
  {
    question: 'Do I need an account to try the demo?',
    answer:
      'No signup required! You can start using the demo immediately without creating an account or providing payment information.',
  },
  {
    question: 'Can NeuroLens integrate with my workflow?',
    answer:
      'Yes, NeuroLens integrates seamlessly with your existing tools via our Chrome and VS Code extensions, plus API access for custom integrations.',
  },
  {
    question: 'What makes NeuroLens different from other AI assistants?',
    answer:
      'NeuroLens learns your unique writing style and context, providing personalized assistance that improves over time. Plus, all your data stays private and local.',
  },
  {
    question: 'Can I cancel my subscription anytime?',
    answer:
      'Absolutely! You can cancel your Pro subscription at any time with no penalties or fees. Your access continues until the end of your billing period.',
  },
  {
    question: 'What kind of support do you offer?',
    answer:
      'Free users get email support, while Pro users receive priority support with faster response times. We also have comprehensive documentation and community forums.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id="faq" className="bg-black">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Frequently Asked{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="glass rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                aria-expanded={openIndex === index}
              >
                <span className="text-lg font-semibold text-white pr-8">
                  {faq.question}
                </span>
                <motion.svg
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-5 h-5 text-cyan-400 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </motion.svg>
              </button>
              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 text-gray-300">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
