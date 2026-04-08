import { useState } from 'react'
import { motion } from 'framer-motion'
import FadeIn from '../components/FadeIn'
import { Calendar, Clock, User, Mail, Phone, ChevronDown } from 'lucide-react'

const services = ['Acne & Scar Treatment', 'Laser Treatments', 'Anti-Aging & Injectables', 'Medical Dermatology', 'Bespoke Skincare Plan', 'Body Contouring', 'General Consultation']
const times = ['9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM']

const inputClass = "w-full bg-white border border-blush rounded-xl px-4 py-3.5 text-sm text-charcoal font-sans placeholder:text-mink/50 focus:outline-none focus:border-dusty transition-colors"

export default function Booking() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', date: '', time: '', notes: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="booking" className="py-28 lg:py-40 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] max-w-2xl max-h-2xl rounded-full bg-champagne/40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[30vw] h-[30vw] max-w-xl max-h-xl rounded-full bg-blush/40 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left Info */}
          <div>
            <FadeIn><p className="section-label mb-5">Book Appointment</p></FadeIn>
            <FadeIn delay={0.1}>
              <h2 className="display-heading text-4xl sm:text-5xl lg:text-6xl mb-8">
                Begin your<br /><em className="text-dusty not-italic">skin journey.</em>
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-mink font-sans font-light text-base leading-relaxed mb-10">
                Schedule a consultation with Dr. Blanc. All appointments include a thorough skin assessment and personalised treatment roadmap.
              </p>
            </FadeIn>

            {/* Info cards */}
            {[
              { icon: Clock, label: 'Consultation Duration', val: '45–60 minutes' },
              { icon: Calendar, label: 'Availability', val: 'Mon – Sat, 9AM – 5PM' },
              { icon: Phone, label: 'Call Us Directly', val: '+1 (212) 555-0198' },
            ].map((item, i) => (
              <FadeIn key={item.label} delay={0.25 + i * 0.1}>
                <div className="flex items-center gap-5 mb-6 last:mb-0">
                  <div className="w-12 h-12 rounded-xl bg-blush flex items-center justify-center flex-shrink-0">
                    <item.icon size={18} className="text-dusty" />
                  </div>
                  <div>
                    <p className="text-xs text-mink font-sans tracking-wide">{item.label}</p>
                    <p className="font-serif text-lg text-charcoal font-light">{item.val}</p>
                  </div>
                </div>
              </FadeIn>
            ))}

            <FadeIn delay={0.6}>
              <div className="mt-10 p-6 bg-ivory rounded-2xl border border-blush">
                <p className="text-xs text-dusty tracking-widest uppercase font-sans mb-2">New patients</p>
                <p className="text-sm text-mink font-sans leading-relaxed">
                  First-time patients receive a complimentary skin analysis and a detailed personalised skincare roadmap.
                </p>
              </div>
            </FadeIn>
          </div>

          {/* Right Form */}
          <FadeIn delay={0.15} direction="left">
            <div className="bg-ivory rounded-3xl p-8 lg:p-10 border border-blush/50">
              {sent ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-blush flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl">✓</span>
                  </div>
                  <h3 className="font-serif text-2xl text-charcoal font-light mb-3">Request Received</h3>
                  <p className="text-mink font-sans text-sm leading-relaxed">
                    Thank you! Our team will confirm your appointment within one business day.
                  </p>
                  <motion.button onClick={() => setSent(false)} whileHover={{ scale: 1.02 }} className="btn-primary mt-8">
                    Book Another
                  </motion.button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-serif text-2xl text-charcoal font-light mb-6">Request an Appointment</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="relative">
                      <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mink/50" />
                      <input type="text" placeholder="Full Name" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className={inputClass + ' pl-10'} />
                    </div>
                    <div className="relative">
                      <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mink/50" />
                      <input type="email" placeholder="Email Address" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} className={inputClass + ' pl-10'} />
                    </div>
                  </div>
                  <div className="relative">
                    <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mink/50" />
                    <input type="tel" placeholder="Phone Number" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className={inputClass + ' pl-10'} />
                  </div>
                  <div className="relative">
                    <select required value={form.service} onChange={e => setForm({...form, service: e.target.value})} className={inputClass + ' appearance-none pr-10 cursor-pointer'}>
                      <option value="" disabled>Select a Service</option>
                      {services.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <ChevronDown size={15} className="absolute right-4 top-1/2 -translate-y-1/2 text-mink/50 pointer-events-none" />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="relative">
                      <Calendar size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mink/50" />
                      <input type="date" required value={form.date} onChange={e => setForm({...form, date: e.target.value})} className={inputClass + ' pl-10'} />
                    </div>
                    <div className="relative">
                      <select value={form.time} onChange={e => setForm({...form, time: e.target.value})} className={inputClass + ' appearance-none pr-10 cursor-pointer'}>
                        <option value="" disabled>Preferred Time</option>
                        {times.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                      <ChevronDown size={15} className="absolute right-4 top-1/2 -translate-y-1/2 text-mink/50 pointer-events-none" />
                    </div>
                  </div>
                  <textarea placeholder="Additional notes or concerns (optional)" rows={3} value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} className={inputClass + ' resize-none'} />
                  <motion.button type="submit" whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }} className="btn-primary w-full justify-center mt-2">
                    Request Appointment
                  </motion.button>
                  <p className="text-[10px] text-mink/60 font-sans text-center">
                    By submitting, you agree to our privacy policy. All information is kept strictly confidential.
                  </p>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
