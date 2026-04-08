import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import FadeIn from '../components/FadeIn'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  { q: 'What should I expect at my first consultation?', a: 'Your first visit includes a comprehensive skin assessment where Dr. Blanc evaluates your skin type, concerns, and medical history. You will leave with a clear, personalised treatment plan and timeline — no pressure, just clarity.' },
  { q: 'How do I know which treatment is right for me?', a: 'Every skin is unique. During your consultation, Dr. Blanc will assess your specific concerns and goals, then recommend the most effective evidence-based approach. We never push unnecessary treatments.' },
  { q: 'Are your aesthetic treatments safe for all skin tones?', a: 'Absolutely. Dr. Blanc has extensive experience treating all Fitzpatrick skin types, and carefully selects laser wavelengths, chemical strengths, and injection techniques appropriate for your unique complexion.' },
  { q: 'What is the downtime for laser treatments?', a: 'This varies by treatment intensity. Superficial treatments may cause mild redness for 24–48 hours. More resurfacing procedures may require 5–7 days of recovery. Dr. Blanc will explain what to expect at your consultation.' },
  { q: 'Do you offer payment plans or financing?', a: 'Yes — we partner with CareCredit and offer in-house flexible payment plans for larger treatment packages. Our team will walk you through all available options to make your care accessible.' },
  { q: 'How soon will I see results from my treatment?', a: 'It depends on the treatment. Some patients notice improvement within days; others, particularly with laser resurfacing or medical dermatology, see peak results after 3–6 months as collagen remodelling occurs.' },
  { q: 'Can I combine multiple treatments?', a: 'Often, combining treatments yields superior results. Dr. Blanc frequently creates multi-modal protocols — for example, pairing laser with topicals or injectables with skincare. Safety and efficacy always guide the plan.' },
]

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false)
  return (
    <FadeIn delay={index * 0.06}>
      <div className={`border-b border-blush last:border-0 transition-colors duration-300 ${open ? 'bg-white/50' : ''}`}>
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center justify-between gap-6 py-6 px-6 text-left group"
        >
          <span className={`font-serif text-lg font-light transition-colors duration-300 ${open ? 'text-dusty' : 'text-charcoal group-hover:text-dusty'}`}>
            {faq.q}
          </span>
          <motion.div animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.25 }}
            className="flex-shrink-0 w-8 h-8 rounded-full border border-blush flex items-center justify-center text-mink group-hover:border-dusty group-hover:text-dusty transition-colors">
            <Plus size={14} />
          </motion.div>
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <p className="text-mink font-sans font-light text-sm leading-relaxed px-6 pb-6">{faq.a}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </FadeIn>
  )
}

export default function FAQ() {
  return (
    <section id="faq" className="py-28 lg:py-40 bg-ivory relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[35vw] h-[35vw] max-w-xl max-h-xl rounded-full bg-champagne/50 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <FadeIn><p className="section-label mb-5">FAQ</p></FadeIn>
            <FadeIn delay={0.1}>
              <h2 className="display-heading text-4xl sm:text-5xl lg:text-6xl mb-8">
                Answers to<br />your <em className="text-dusty not-italic">questions.</em>
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-mink font-sans font-light text-base leading-relaxed mb-8">
                Have more questions? Our team is always happy to help — reach out before booking if you prefer to chat first.
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <a href="mailto:hello@drblancskin.com" className="section-label hover:text-charcoal transition-colors">
                hello@drblancskin.com →
              </a>
            </FadeIn>
          </div>

          <div className="bg-white rounded-3xl border border-blush/50 overflow-hidden">
            {faqs.map((faq, i) => (
              <FAQItem key={i} faq={faq} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
