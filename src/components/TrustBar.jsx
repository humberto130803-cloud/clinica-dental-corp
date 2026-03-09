import { motion } from 'framer-motion'
import { FaStar, FaTooth, FaClock, FaHeart } from 'react-icons/fa'

const stats = [
  { icon: FaStar, value: '5.0', label: 'Calificación Google', color: 'text-accent' },
  { icon: FaTooth, value: '1 Cita', label: 'Restauraciones rápidas', color: 'text-primary' },
  { icon: FaClock, value: 'L–V', label: '9 a.m. – 6 p.m.', color: 'text-secondary' },
  { icon: FaHeart, value: '100%', label: 'Compromiso contigo', color: 'text-primary' },
]

export default function TrustBar() {
  return (
    <section className="relative -mt-16 z-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="text-center"
              >
                <stat.icon className={`mx-auto text-2xl ${stat.color} mb-2`} />
                <p className="font-heading font-bold text-2xl text-primary-dark">{stat.value}</p>
                <p className="text-warm-gray-light text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
