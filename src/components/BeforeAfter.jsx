import { motion } from 'framer-motion'

const cases = [
  {
    image: '/post_2.jpg',
    title: 'Cambios Reales',
    description: 'Transformación dental completa con odontología estética.',
  },
  {
    image: '/post_3.jpg',
    title: 'Reparación por Accidente',
    description: 'Fractura dental reparada en una sola cita.',
  },
  {
    image: '/post_4.jpg',
    title: 'Fractura en Central',
    description: 'Restauración de diente central fracturado — resultado natural.',
  },
]

export default function BeforeAfter() {
  return (
    <section id="resultados" className="py-24 px-4 sm:px-6 lg:px-8 bg-primary-dark relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(91,164,217,0.15),transparent_60%)]" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-secondary font-semibold text-sm tracking-widest uppercase">Resultados Reales</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mt-3">
            Antes y después de nuestros tratamientos
          </h2>
          <p className="text-primary-light mt-4 max-w-2xl mx-auto text-lg">
            Casos reales de pacientes que recuperaron su sonrisa con nosotros.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {cases.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-heading font-bold text-xl text-white mb-1">{item.title}</h3>
                  <p className="text-primary-light text-sm">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
