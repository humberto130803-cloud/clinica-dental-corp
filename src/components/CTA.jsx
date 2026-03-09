import { motion } from 'framer-motion'
import { FaWhatsapp, FaPhone } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function CTA() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1920&q=80)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/95 to-primary/85" />

      <div className="relative max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block bg-secondary/80 text-white px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
            ¿Listo para sonreír?
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Agenda tu cita hoy y transforma tu sonrisa
          </h2>
          <p className="text-primary-light text-lg sm:text-xl mb-10 max-w-2xl mx-auto">
            Consulta desde $20 y limpieza desde $50. Atención personalizada con la Dra. Rosalba Sanjur.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href={siteConfig.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-[#25D366] text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-[#1eb954] transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
          >
            <FaWhatsapp size={22} />
            WhatsApp
          </a>
          <a
            href={`tel:+507${siteConfig.phone.replace('-', '')}`}
            className="flex items-center justify-center gap-3 bg-white text-primary-dark px-10 py-4 rounded-full font-bold text-lg hover:bg-cream transition-all shadow-xl"
          >
            <FaPhone />
            {siteConfig.phone}
          </a>
        </motion.div>
      </div>
    </section>
  )
}
