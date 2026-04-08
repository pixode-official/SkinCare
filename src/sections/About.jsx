import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import FadeIn from '../components/FadeIn'
import { Award, BookOpen, Star, Users } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const credentials = [
  { icon: Award, label: 'FAAD Certified', sub: 'Fellow, American Academy of Dermatology' },
  { icon: BookOpen, label: 'Harvard Medical', sub: 'MD, Residency & Fellowship Trained' },
  { icon: Star, label: 'Top Rated', sub: 'Named Top Doctor 8 consecutive years' },
  { icon: Users, label: '4,000+ Patients', sub: 'Across diverse skin types & conditions' },
]

export default function About() {
  const lineRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(lineRef.current, {
        scaleX: 0, transformOrigin: 'left center', duration: 1.2, ease: 'power3.out',
        scrollTrigger: { trigger: lineRef.current, start: 'top 85%', toggleActions: 'play none none none' },
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" className="py-28 lg:py-40 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] max-w-2xl max-h-2xl rounded-full bg-blush/30 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div>
            <FadeIn>
              <p className="section-label mb-5">About the Doctor</p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h2 className="display-heading text-4xl sm:text-5xl lg:text-6xl mb-8">
                Where science<br />meets <em className="text-dusty not-italic">artistry.</em>
              </h2>
            </FadeIn>
            <div ref={lineRef} className="h-px bg-rose/40 w-full mb-8" />
            <FadeIn delay={0.2}>
              <p className="text-mink font-sans font-light text-base leading-relaxed mb-5">
                Dr. Celeste Blanc is a board-certified dermatologist with a passion for helping patients achieve their healthiest, most confident skin. After completing her residency at Massachusetts General Hospital and a fellowship in cosmetic dermatology, she founded this practice in 2009.
              </p>
              <p className="text-mink font-sans font-light text-base leading-relaxed mb-10">
                Her philosophy: every skin is unique. Dr. Blanc combines the latest evidence-based treatments with a deeply personal approach, ensuring each patient receives a care plan tailored specifically to their needs and goals.
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <motion.a href="#booking" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="btn-primary">
                Meet Dr. Blanc
              </motion.a>
            </FadeIn>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {credentials.map((item, i) => (
              <FadeIn key={item.label} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(196,150,142,0.12)' }}
                  transition={{ duration: 0.3 }}
                  className="bg-ivory border border-blush rounded-2xl p-6 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-blush flex items-center justify-center mb-4 group-hover:bg-rose/20 transition-colors">
                    <item.icon size={18} className="text-dusty" />
                  </div>
                  <p className="font-serif text-lg text-charcoal font-light mb-1">{item.label}</p>
                  <p className="text-xs text-mink font-sans leading-relaxed">{item.sub}</p>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
