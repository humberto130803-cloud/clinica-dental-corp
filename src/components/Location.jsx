import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaPhone, FaWhatsapp, FaInstagram, FaClock } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Location() {
  return (
    <section id="contacto" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div
        className="absolute inset-0 bg-cover bg-center opacity-5"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1920&q=80)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-cream to-white" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-secondary font-semibold text-sm tracking-widest uppercase">Ubicación</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary-dark mt-3">
            Encuéntranos en David, Chiriquí
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <h3 className="font-heading font-bold text-xl text-primary-dark mb-6">Información de Contacto</h3>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary-light/30 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FaMapMarkerAlt className="text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-primary-dark">Dirección</p>
                    <p className="text-warm-gray-light">{siteConfig.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary-light/30 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FaPhone className="text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-primary-dark">Teléfono</p>
                    <a href={`tel:+507${siteConfig.phone.replace('-', '')}`} className="text-warm-gray-light hover:text-primary transition-colors">
                      {siteConfig.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#25D366]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FaWhatsapp className="text-[#25D366]" />
                  </div>
                  <div>
                    <p className="font-semibold text-primary-dark">WhatsApp</p>
                    <a href={siteConfig.whatsappLink} target="_blank" rel="noopener noreferrer" className="text-warm-gray-light hover:text-[#25D366] transition-colors">
                      {siteConfig.whatsapp}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-secondary-light/30 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FaInstagram className="text-secondary" />
                  </div>
                  <div>
                    <p className="font-semibold text-primary-dark">Instagram</p>
                    <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className="text-warm-gray-light hover:text-secondary transition-colors">
                      {siteConfig.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <FaClock className="text-primary text-xl" />
                <h3 className="font-heading font-bold text-xl text-primary-dark">Horario de Atención</h3>
              </div>
              <div className="space-y-3">
                {siteConfig.hours.map((h) => (
                  <div key={h.day} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                    <span className="font-medium text-primary-dark">{h.day}</span>
                    <span className={h.time === 'Cerrado' ? 'text-secondary font-medium' : 'text-warm-gray-light'}>
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-3xl overflow-hidden shadow-2xl h-full min-h-[500px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15770.0!2d-82.43!3d8.43!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8fa5610d7e5fab0b%3A0x7c8b8b8b8b8b8b8b!2sDavid%2C%20Provincia%20de%20Chiriqu%C3%AD%2C%20Panam%C3%A1!5e0!3m2!1ses!2spa!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '500px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de Clínica Dental Corp"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
