import { motion } from 'framer-motion'
import { FaCheckCircle } from 'react-icons/fa'

const highlights = [
  'Atención personalizada y cercana',
  'Resultados en una sola cita',
  'Precios accesibles para toda la familia',
  'Instalaciones modernas y acogedoras',
  'Años de experiencia profesional',
]

export default function About() {
  return (
    <section id="nosotros" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/google_photo_2.jpg"
                alt="Dra. Rosalba Sanjur"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/40 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary rounded-2xl p-6 shadow-xl hidden sm:block">
              <p className="font-heading font-bold text-3xl text-white">5.0</p>
              <p className="text-primary-light text-sm">Estrellas en Google</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="text-secondary font-semibold text-sm tracking-widest uppercase">Sobre Nosotros</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary-dark mt-3 mb-6">
              Cuidamos tu sonrisa con dedicación y cariño
            </h2>
            <p className="text-warm-gray-light text-lg leading-relaxed mb-6">
              En <strong className="text-primary-dark">Clínica Dental Corp</strong>, la Dra. Rosalba Sanjur y su equipo
              se dedican a brindar una atención dental de calidad en un ambiente cálido y profesional.
              Ubicados en David, Chiriquí, somos la opción confiable para el cuidado bucal de toda tu familia.
            </p>
            <p className="text-warm-gray-light text-lg leading-relaxed mb-8">
              Nos especializamos en restauraciones dentales rápidas y efectivas — la mayoría completadas en
              una sola cita. Tu comodidad y satisfacción son nuestra prioridad.
            </p>

            <ul className="space-y-3">
              {highlights.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <FaCheckCircle className="text-primary flex-shrink-0" />
                  <span className="text-warm-gray">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
