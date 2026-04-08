import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const sectionRef = useRef(null)
  const bgRef = useRef(null)
  const imgRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 30, ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to(imgRef.current, {
        yPercent: 12, ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="hero" className="relative min-h-screen flex items-center overflow-hidden bg-ivory pt-24">
      <div ref={bgRef} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[55vw] h-[55vw] max-w-3xl max-h-3xl rounded-full bg-blush/60 blur-3xl" />
        <div className="absolute bottom-[-15%] left-[-10%] w-[40vw] h-[40vw] max-w-2xl max-h-2xl rounded-full bg-champagne/50 blur-3xl" />
        <div className="absolute top-[30%] left-[20%] w-[20vw] h-[20vw] max-w-lg max-h-lg rounded-full bg-rose/10 blur-2xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-[85vh]">
          <div className="order-2 lg:order-1 flex flex-col justify-center pt-8 lg:pt-0">
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="section-label mb-6">
              ✦ Board-Certified Dermatologist
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.35 }} className="display-heading text-5xl sm:text-6xl lg:text-7xl xl:text-[80px] mb-8">
              Your Skin<br /><em className="text-dusty not-italic">Deserves</em><br />the Best.
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.55 }} className="text-mink font-sans font-light text-lg leading-relaxed max-w-md mb-10">
              Precision dermatology and aesthetic medicine designed around you. Over 15 years of clinical expertise, with a gentle touch.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.7 }} className="flex flex-wrap gap-4">
              <motion.a href="#booking" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="btn-primary">Book a Consultation</motion.a>
              <motion.a href="#services" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="btn-outline">Explore Services</motion.a>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.9 }} className="flex gap-10 mt-14 pt-10 border-t border-blush">
              {[['15+', 'Years Experience'], ['4,000+', 'Patients Treated'], ['98%', 'Satisfaction Rate']].map(([num, label]) => (
                <div key={label} className="flex flex-col">
                  <span className="font-serif text-3xl text-charcoal font-light">{num}</span>
                  <span className="text-xs text-mink tracking-wide font-sans mt-1">{label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, delay: 0.2 }} className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute -inset-3 border border-rose/30 rounded-[2rem]" />
              <div className="absolute -inset-6 border border-champagne/40 rounded-[2.5rem]" />
              <div ref={imgRef} className="relative w-72 h-[430px] sm:w-80 sm:h-[480px] lg:w-[390px] lg:h-[560px] rounded-[1.75rem] overflow-hidden shadow-2xl shadow-rose/15">
                <div className="absolute inset-0 bg-gradient-to-b from-champagne via-blush to-rose/30" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
                  <div className="w-28 h-28 rounded-full bg-mink/20 flex items-center justify-center mb-6">
                    <svg viewBox="0 0 80 80" className="w-16 h-16" fill="none">
                      <circle cx="40" cy="28" r="18" fill="#8B7B74" opacity="0.5"/>
                      <path d="M8 80 Q16 52 40 48 Q64 52 72 80Z" fill="#8B7B74" opacity="0.5"/>
                    </svg>
                  </div>
                  <p className="font-serif text-2xl text-charcoal font-light">Dr. Celeste Blanc</p>
                  <p className="text-xs tracking-widest text-dusty uppercase mt-2 font-sans">MD, FAAD</p>
                  <div className="mt-4 px-4 py-2 border border-rose/30 rounded-full">
                    <p className="text-xs text-mink font-sans">Board-Certified Dermatologist</p>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-champagne/60 to-transparent" />
              </div>
              <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 1.1 }} className="absolute -right-4 lg:-right-8 top-16 bg-white/90 backdrop-blur-sm rounded-2xl px-5 py-4 shadow-lg shadow-rose/10 border border-blush">
                <p className="text-xs text-dusty tracking-wide uppercase font-sans">Est.</p>
                <p className="font-serif text-2xl text-charcoal font-light">2009</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 1.3 }} className="absolute -left-4 lg:-left-10 bottom-20 bg-white/90 backdrop-blur-sm rounded-2xl px-5 py-4 shadow-lg shadow-rose/10 border border-blush max-w-[180px]">
                <div className="flex gap-0.5 mb-2">{[...Array(5)].map((_, i) => <span key={i} className="text-dusty text-xs">★</span>)}</div>
                <p className="text-xs text-charcoal font-sans leading-relaxed">"Life-changing treatment. Truly exceptional care."</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-mink">
        <span className="text-[10px] tracking-[0.2em] uppercase font-sans">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}><ArrowDown size={14} /></motion.div>
      </motion.div>
    </section>
  )
}
