import { motion } from 'framer-motion'
import FadeIn from '../components/FadeIn'
import { Instagram, Facebook, Youtube, MapPin, Phone, Mail } from 'lucide-react'

const links = {
  Treatments: ['Acne Treatment', 'Laser Therapy', 'Injectables', 'Medical Derm', 'Body Contouring'],
  'The Clinic': ['About Dr. Blanc', 'Our Approach', 'Before & After', 'Patient Stories', 'FAQ'],
  'Contact Us': ['hello@drblancskin.com', '+1 (212) 555-0198', '128 Park Ave, Suite 3, New York, NY', 'Mon–Sat: 9AM–5PM'],
}

export default function Footer() {
  return (
    <footer className="bg-charcoal text-ivory/80 pt-20 pb-10 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] max-w-2xl max-h-2xl rounded-full bg-mink/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <FadeIn>
              <div className="mb-6">
                <p className="font-serif text-xl text-ivory font-light tracking-wide">Dr. Celeste Blanc</p>
                <p className="text-[10px] tracking-[0.3em] uppercase text-rose/60 font-sans mt-1">Dermatology & Aesthetics</p>
              </div>
              <p className="text-sm font-sans font-light leading-relaxed text-ivory/50 mb-8">
                Precision dermatology. Personalised care. Extraordinary results. Located in the heart of New York City.
              </p>
              <div className="flex gap-4">
                {[Instagram, Facebook, Youtube].map((Icon, i) => (
                  <motion.a key={i} href="#" whileHover={{ scale: 1.15, color: '#D4A5A5' }} whileTap={{ scale: 0.9 }}
                    className="w-9 h-9 rounded-full border border-ivory/10 flex items-center justify-center text-ivory/40 hover:border-rose/40 hover:text-rose/80 transition-colors">
                    <Icon size={15} />
                  </motion.a>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Links */}
          {Object.entries(links).map(([heading, items], gi) => (
            <FadeIn key={heading} delay={gi * 0.1}>
              <div>
                <p className="text-xs tracking-widest uppercase text-ivory/30 font-sans mb-5">{heading}</p>
                <ul className="space-y-3">
                  {items.map((item, i) => (
                    <li key={i}>
                      <a href="#" className="text-sm font-sans font-light text-ivory/50 hover:text-ivory transition-colors duration-200">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* CTA Banner */}
        <FadeIn>
          <div className="border border-ivory/10 rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6 mb-12">
            <div>
              <p className="font-serif text-2xl text-ivory font-light">Ready to transform your skin?</p>
              <p className="text-sm text-ivory/40 font-sans mt-1">New patients welcome. Consultation slots are limited.</p>
            </div>
            <motion.a href="#booking" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              className="flex-shrink-0 inline-flex items-center gap-2 bg-rose/80 text-ivory px-7 py-3.5 text-xs tracking-widest uppercase font-sans font-medium hover:bg-rose transition-colors">
              Book Appointment
            </motion.a>
          </div>
        </FadeIn>

        {/* Bottom bar */}
        <div className="border-t border-ivory/8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ivory/25 font-sans">© {new Date().getFullYear()} Dr. Celeste Blanc MD. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'HIPAA Notice'].map(l => (
              <a key={l} href="#" className="text-xs text-ivory/25 font-sans hover:text-ivory/50 transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
