import { motion } from 'framer-motion'
import { FaTooth, FaStethoscope, FaTools, FaMagic, FaAmbulance, FaTeeth } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

const iconMap = {
  tooth: FaTooth,
  stethoscope: FaStethoscope,
  repair: FaTools,
  sparkle: FaMagic,
  emergency: FaAmbulance,
  general: FaTeeth,
}

export default function Services() {
  return (
    <section id="servicios" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed opacity-5"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1920&q=80)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-cream via-cream/95 to-cream" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-secondary font-semibold text-sm tracking-widest uppercase">Nuestros Servicios</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary-dark mt-3">
            Soluciones dentales para toda la familia
          </h2>
          <p className="text-warm-gray-light mt-4 max-w-2xl mx-auto text-lg">
            Ofrecemos una amplia gama de servicios odontológicos con atención profesional y precios accesibles.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon] || FaTooth
            return (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
              >
                <div className="w-14 h-14 bg-primary-light/30 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <Icon className="text-2xl text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-heading font-bold text-xl text-primary-dark mb-3">{service.name}</h3>
                <p className="text-warm-gray-light leading-relaxed mb-4">{service.description}</p>
                {service.price && (
                  <span className="inline-block bg-secondary-light/50 text-secondary px-4 py-1.5 rounded-full text-sm font-bold">
                    Desde {service.price}
                  </span>
                )}
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href={siteConfig.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-dark transition-all shadow-lg hover:shadow-xl"
          >
            Consulta por tu tratamiento
          </a>
        </motion.div>
      </div>
    </section>
  )
}
