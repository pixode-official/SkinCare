import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import FadeIn from '../components/FadeIn'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    name: 'Amara J.',
    role: 'Acne Treatment Patient',
    stars: 5,
    text: 'After years of struggling with cystic acne, Dr. Blanc completely changed my skin — and my confidence. Her approach is thorough, compassionate, and utterly effective. I wish I had found her sooner.',
    initials: 'AJ',
    color: '#D4A5A5',
  },
  {
    name: 'Sophie L.',
    role: 'Laser & Anti-Aging Patient',
    stars: 5,
    text: 'The most professional dermatology experience I have ever had. The clinic is serene, the results are extraordinary, and Dr. Blanc makes you feel completely at ease. Truly a cut above.',
    initials: 'SL',
    color: '#C4968E',
  },
  {
    name: 'Priya M.',
    role: 'Medical Dermatology Patient',
    stars: 5,
    text: 'Dr. Blanc diagnosed my rosacea in minutes after years of misdiagnoses elsewhere. Her treatment plan was clear and the improvement was visible within weeks. I cannot recommend her highly enough.',
    initials: 'PM',
    color: '#B5C4B1',
  },
  {
    name: 'Charlotte W.',
    role: 'Skincare & Injectables Patient',
    stars: 5,
    text: 'Natural, subtle, perfect. She listened to everything I wanted and delivered results that look like I just had a very good holiday, not a treatment. That is exactly the art of what she does.',
    initials: 'CW',
    color: '#D4A5A5',
  },
  {
    name: 'Elena R.',
    role: 'Body Contouring Patient',
    stars: 5,
    text: 'The attention to detail at every step of the process is remarkable. From consultation to aftercare, every touchpoint is handled with warmth and professionalism. Worth every penny.',
    initials: 'ER',
    color: '#EDE0D4',
  },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const autoRef = useRef(null)

  const prev = () => setActive(a => (a - 1 + testimonials.length) % testimonials.length)
  const next = () => setActive(a => (a + 1) % testimonials.length)

  useEffect(() => {
    autoRef.current = setInterval(next, 6000)
    return () => clearInterval(autoRef.current)
  }, [])

  const t = testimonials[active]

  return (
    <section id="testimonials" className="py-28 lg:py-40 bg-ivory relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-3xl max-h-3xl rounded-full bg-blush/25 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <FadeIn>
          <p className="section-label mb-5 text-center">Patient Stories</p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h2 className="display-heading text-4xl sm:text-5xl lg:text-6xl text-center mb-16">
            Words from our<br /><em className="text-dusty not-italic">patients.</em>
          </h2>
        </FadeIn>

        {/* Main testimonial card */}
        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="bg-white rounded-3xl p-10 lg:p-14 shadow-sm shadow-rose/8 border border-blush/50 relative"
            >
              <Quote size={36} className="text-blush mb-6 opacity-80" />
              <p className="font-serif text-xl lg:text-2xl text-charcoal font-light leading-relaxed mb-10 italic">
                "{t.text}"
              </p>
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-white text-sm font-sans font-medium"
                  style={{ backgroundColor: t.color }}>
                  {t.initials}
                </div>
                <div>
                  <p className="font-sans font-medium text-charcoal text-sm">{t.name}</p>
                  <p className="text-xs text-mink font-sans">{t.role}</p>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {[...Array(t.stars)].map((_, i) => <span key={i} className="text-dusty text-sm">★</span>)}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <motion.button key={i} onClick={() => setActive(i)}
                  animate={{ width: i === active ? 28 : 8 }}
                  transition={{ duration: 0.35 }}
                  className={`h-2 rounded-full transition-colors duration-300 ${i === active ? 'bg-dusty' : 'bg-blush'}`}
                />
              ))}
            </div>
            <div className="flex gap-3">
              <motion.button onClick={prev} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.93 }}
                className="w-11 h-11 rounded-full border border-blush flex items-center justify-center text-mink hover:border-dusty hover:text-dusty transition-colors">
                <ChevronLeft size={18} />
              </motion.button>
              <motion.button onClick={next} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.93 }}
                className="w-11 h-11 rounded-full bg-charcoal flex items-center justify-center text-ivory hover:bg-dusty transition-colors">
                <ChevronRight size={18} />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mini cards row */}
        <div className="hidden lg:flex justify-center gap-5 mt-14">
          {testimonials.map((test, i) => (
            <motion.button key={i} onClick={() => setActive(i)}
              whileHover={{ y: -3 }}
              animate={{ opacity: i === active ? 1 : 0.45, scale: i === active ? 1.03 : 1 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-3 bg-white border border-blush px-4 py-3 rounded-2xl cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs"
                style={{ backgroundColor: test.color }}>
                {test.initials}
              </div>
              <div className="text-left">
                <p className="text-xs font-sans font-medium text-charcoal">{test.name}</p>
                <div className="flex gap-0.5">{[...Array(5)].map((_, s) => <span key={s} className="text-dusty text-[9px]">★</span>)}</div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
