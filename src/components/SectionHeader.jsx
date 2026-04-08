import React from 'react'
import { motion } from 'framer-motion'

export default function SectionHeader({ tag, title, subtitle, align = 'center', light = false }) {
  const alignClass = align === 'left' ? 'items-start text-left' : 'items-center text-center'

  return (
    <div className={`flex flex-col gap-4 ${alignClass}`}>
      {tag && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3"
        >
          <span className="w-8 h-px bg-gold" />
          <span className={`text-xs tracking-[0.18em] uppercase font-medium ${light ? 'text-light-gold' : 'text-deep-rose'}`}>
            {tag}
          </span>
        </motion.div>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className={`font-display text-4xl md:text-5xl lg:text-6xl leading-tight ${light ? 'text-white' : 'text-charcoal'}`}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className={`text-base md:text-lg max-w-xl leading-relaxed ${light ? 'text-blush/70' : 'text-warm-gray'}`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}
