import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import FadeIn from '../components/FadeIn'
import { ChevronLeft, ChevronRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const cases = [
  { id: 1, treatment: 'Acne & Scar Revision', duration: '6 Month Journey', tag: 'Laser + Chemical Peel' },
  { id: 2, treatment: 'Pigmentation Correction', duration: '4 Month Journey', tag: 'IPL + Prescription' },
  { id: 3, treatment: 'Anti-Aging Refresh', duration: '3 Month Journey', tag: 'Fillers + Botox' },
  { id: 4, treatment: 'Rosacea Management', duration: '5 Month Journey', tag: 'Vascular Laser' },
]

const palette = [
  ['#F0E6E0', '#D4A5A5'],
  ['#EDE0D4', '#C4968E'],
  ['#F0E6E0', '#B5C4B1'],
  ['#EDE0D4', '#D4A5A5'],
]

function CaseCard({ c, idx }) {
  const [before, setBefore] = useState(true)
  const [col1, col2] = palette[idx % palette.length]

  return (
    <FadeIn delay={idx * 0.1}>
      <div className="group rounded-2xl overflow-hidden border border-blush/50 bg-white">
        {/* Image area */}
        <div className="relative h-64 overflow-hidden cursor-pointer" onClick={() => setBefore(!before)}>
          <AnimatePresence mode="wait">
            {before ? (
              <motion.div key="before" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
                className="absolute inset-0 flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, ${col1}, ${col2})` }}>
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-white/20 mx-auto mb-3 flex items-center justify-center">
                    <svg viewBox="0 0 60 60" className="w-12 h-12"><circle cx="30" cy="20" r="12" fill="white" opacity="0.5"/><path d="M6 60 Q12 40 30 36 Q48 40 54 60Z" fill="white" opacity="0.5"/></svg>
                  </div>
                  <span className="text-white/80 text-xs tracking-widest uppercase font-sans">Before</span>
                </div>
              </motion.div>
            ) : (
              <motion.div key="after" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
                className="absolute inset-0 flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, #FAF8F4, ${col1})` }}>
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full mx-auto mb-3 flex items-center justify-center" style={{ background: col2 + '40' }}>
                    <svg viewBox="0 0 60 60" className="w-12 h-12"><circle cx="30" cy="20" r="12" fill={col2} opacity="0.7"/><path d="M6 60 Q12 40 30 36 Q48 40 54 60Z" fill={col2} opacity="0.7"/></svg>
                  </div>
                  <span className="text-mink text-xs tracking-widest uppercase font-sans">After</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Toggle hint */}
          <div className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm rounded-full px-3 py-1">
            <span className="text-[9px] tracking-widest uppercase text-mink font-sans">Tap to toggle</span>
          </div>

          {/* Before/After label */}
          <div className="absolute bottom-3 left-3 flex gap-2">
            {['Before', 'After'].map(l => (
              <button key={l} onClick={(e) => { e.stopPropagation(); setBefore(l === 'Before') }}
                className={`text-[9px] tracking-widest uppercase px-3 py-1 rounded-full font-sans transition-all ${
                  (l === 'Before') === before ? 'bg-charcoal text-ivory' : 'bg-white/70 text-mink'
                }`}>{l}</button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="p-5">
          <span className="text-[10px] tracking-widest uppercase text-dusty font-sans">{c.tag}</span>
          <h4 className="font-serif text-lg text-charcoal font-light mt-1 mb-0.5">{c.treatment}</h4>
          <p className="text-xs text-mink font-sans">{c.duration}</p>
        </div>
      </div>
    </FadeIn>
  )
}

export default function Results() {
  const tickerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(tickerRef.current, {
        xPercent: -50, ease: 'none', duration: 20, repeat: -1,
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="results" className="py-28 lg:py-40 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8 mb-16">
          <div>
            <FadeIn><p className="section-label mb-5">Real Results</p></FadeIn>
            <FadeIn delay={0.1}>
              <h2 className="display-heading text-4xl sm:text-5xl lg:text-6xl">
                Before &<br /><em className="text-dusty not-italic">After.</em>
              </h2>
            </FadeIn>
          </div>
          <FadeIn delay={0.2} direction="left">
            <p className="text-mink font-sans font-light max-w-xs leading-relaxed">
              Real patients, real results. Each case is treated with the utmost privacy and care.
            </p>
          </FadeIn>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cases.map((c, i) => <CaseCard key={c.id} c={c} idx={i} />)}
        </div>

        <FadeIn delay={0.2}>
          <div className="mt-10 text-center">
            <p className="text-xs text-mink font-sans">* Results shown with patient consent. Individual results may vary.</p>
          </div>
        </FadeIn>
      </div>

      {/* GSAP Ticker */}
      <div className="mt-20 overflow-hidden border-y border-blush py-5">
        <div ref={tickerRef} className="flex gap-12 whitespace-nowrap" style={{ width: 'max-content' }}>
          {[...Array(2)].map((_, gi) => (
            <div key={gi} className="flex gap-12">
              {['Acne Clarity', 'Laser Precision', 'Ageless Beauty', 'Healthy Glow', 'Skin Confidence', 'Expert Care', 'Bespoke Treatments'].map(t => (
                <span key={t} className="font-serif text-2xl text-blush font-light tracking-wide">{t} <span className="text-rose/40 mx-2">✦</span></span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
