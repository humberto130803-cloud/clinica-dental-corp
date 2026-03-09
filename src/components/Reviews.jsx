import { motion } from 'framer-motion'
import { FaStar, FaGoogle } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Reviews() {
  return (
    <section id="resenas" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-secondary font-semibold text-sm tracking-widest uppercase">Testimonios</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary-dark mt-3">
            Lo que dicen nuestros pacientes
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className="text-accent text-xl" />
              ))}
            </div>
            <span className="font-bold text-primary-dark text-lg">{siteConfig.rating}</span>
            <span className="text-warm-gray-light">en Google</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-cream rounded-3xl p-8 shadow-lg border border-primary-light/20"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(review.stars)].map((_, j) => (
                  <FaStar key={j} className="text-accent" />
                ))}
              </div>
              <p className="text-warm-gray text-lg leading-relaxed mb-6 italic">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary-light/40 rounded-full flex items-center justify-center">
                  <span className="font-heading font-bold text-primary-dark text-lg">
                    {review.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-primary-dark">{review.name}</p>
                  <div className="flex items-center gap-1 text-warm-gray-light text-sm">
                    <FaGoogle className="text-xs" />
                    <span>Reseña de Google</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-warm-gray-light">
            ¿Ya nos visitaste?{' '}
            <a
              href={siteConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold hover:text-primary-dark transition-colors underline"
            >
              Déjanos tu reseña en Google
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
