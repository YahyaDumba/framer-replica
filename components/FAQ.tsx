'use client'

import { useState } from 'react'
import styles from './FAQ.module.css'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

const faqs = [
  {
    question: "Is Framer really free?",
    answer: "Yes! Designing in Framer is completely free. You only pay when you want to launch your site on a custom domain with advanced features like site search or more editors."
  },
  {
    question: "Can I import my Figma designs?",
    answer: "Absolutely. Framer has a powerful Figma plugin that allows you to copy and paste your designs directly into Framer while preserving all your layers and structure."
  },
  {
    question: "Do I need to know how to code?",
    answer: "Not at all. Framer is a no-code tool that gives you the power of code through a visual interface. You can build complex interactions and animations without writing a single line of CSS or JS."
  },
  {
    question: "Is Framer good for SEO?",
    answer: "Yes, Framer sites are built for performance and SEO. We handle all the technical details like semantic HTML, automatic sitemaps, and fast loading speeds out of the box."
  }
]

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-section px-xl max-w-[1199px] mx-auto">
      <h2 className="display-xl mb-xxl text-center">Frequently Asked Questions</h2>
      <div className={styles.faqContainer}>
        {faqs.map((faq, i) => (
          <div key={i} className={styles.faqItem}>
            <button 
              className={cn(styles.faqQuestion, "w-full text-left")}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            >
              <span>{faq.question}</span>
              <motion.span
                animate={{ rotate: openIndex === i ? 45 : 0 }}
                transition={{ duration: 0.3 }}
                className="text-2xl text-ink-muted"
              >
                +
              </motion.span>
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className={styles.faqAnswer}>
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  )
}
