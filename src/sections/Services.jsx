import { motion } from 'framer-motion'
import FadeIn from '../components/FadeIn'
import { ArrowUpRight } from 'lucide-react'

const services = [
  {
    num: '01',
    title: 'Acne & Scar Treatment',
    desc: 'Comprehensive acne management using the latest topical, oral, and procedural therapies tailored to your skin type.',
    tags: ['Chemical Peels', 'Laser Resurfacing', 'Microneedling'],
  },
  {
    num: '02',
    title: 'Laser Treatments',
    desc: 'State-of-the-art laser technology for pigmentation, vascular lesions, hair removal, and full skin rejuvenation.',
    tags: ['Fraxel', 'IPL', 'Nd:YAG'],
  },
  {
    num: '03',
    title: 'Anti-Aging & Injectables',
    desc: 'Subtle, natural-looking neurotoxin and filler treatments to restore volume and smooth fine lines gracefully.',
    tags: ['Botox', 'Dermal Fillers', 'Kybella'],
  },
  {
    num: '04',
    title: 'Medical Dermatology',
    desc: 'Expert diagnosis and management of eczema, psoriasis, rosacea, skin cancer screening, and complex skin disorders.',
    tags: ['Eczema', 'Psoriasis', 'Skin Cancer'],
  },
  {
    num: '05',
    title: 'Bespoke Skincare Plans',
    desc: 'Personalised prescription and cosmeceutical regimens, backed by your skin\'s biology and your lifestyle goals.',
    tags: ['Prescription', 'Cosmeceuticals', 'Routine Design'],
  },
  {
    num: '06',
    title: 'Body Contouring',
    desc: 'Non-invasive fat reduction and skin tightening treatments for a sculpted, refreshed silhouette without surgery.',
    tags: ['CoolSculpting', 'RF Lifting', 'Ultherapy'],
  },
]

export default function Services() {
  return (
    <section id="services" className="py-28 lg:py-40 bg-ivory relative">
      <div className="absolute bottom-0 left-0 w-[35vw] h-[35vw] max-w-xl max-h-xl rounded-full bg-champagne/50 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 lg:mb-20">
          <div>
            <FadeIn><p className="section-label mb-5">Our Services</p></FadeIn>
            <FadeIn delay={0.1}>
              <h2 className="display-heading text-4xl sm:text-5xl lg:text-6xl">
                Treatments that<br /><em className="text-dusty not-italic">transform.</em>
              </h2>
            </FadeIn>
          </div>
          <FadeIn delay={0.2} direction="left">
            <p className="text-mink font-sans font-light max-w-sm leading-relaxed">
              Every treatment is performed with meticulous precision and a commitment to natural, beautiful results.
            </p>
          </FadeIn>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((svc, i) => (
            <FadeIn key={svc.num} delay={i * 0.07}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="group bg-white border border-blush/60 rounded-2xl p-8 flex flex-col h-full cursor-pointer hover:border-rose/40 hover:shadow-xl hover:shadow-rose/8 transition-all duration-400"
              >
                <div className="flex justify-between items-start mb-6">
                  <span className="font-serif text-4xl text-blush font-light">{svc.num}</span>
                  <motion.div
                    whileHover={{ rotate: 45 }}
                    transition={{ duration: 0.2 }}
                    className="w-9 h-9 rounded-full border border-blush flex items-center justify-center group-hover:border-dusty group-hover:bg-dusty group-hover:text-white transition-all duration-300"
                  >
                    <ArrowUpRight size={15} />
                  </motion.div>
                </div>
                <h3 className="font-serif text-xl text-charcoal font-light mb-3">{svc.title}</h3>
                <p className="text-mink text-sm font-sans leading-relaxed mb-6 flex-1">{svc.desc}</p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {svc.tags.map(tag => (
                    <span key={tag} className="text-[10px] tracking-widest uppercase text-dusty border border-blush px-3 py-1 rounded-full font-sans">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
