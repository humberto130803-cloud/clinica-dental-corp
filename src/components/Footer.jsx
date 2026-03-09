import { FaInstagram, FaWhatsapp, FaPhone, FaMapMarkerAlt, FaTooth } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white pt-16 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.jpg" alt="Logo" className="h-12 rounded-lg" />
              <div>
                <h3 className="font-heading font-bold text-lg">{siteConfig.businessName}</h3>
                <p className="text-primary-light text-sm">{siteConfig.tagline}</p>
              </div>
            </div>
            <p className="text-primary-light/80 leading-relaxed">
              Tu clínica dental de confianza en David, Chiriquí. Atención personalizada y resultados en una sola cita.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Contacto</h4>
            <ul className="space-y-3">
              <li>
                <a href={`tel:+507${siteConfig.phone.replace('-', '')}`} className="flex items-center gap-2 text-primary-light/80 hover:text-white transition-colors">
                  <FaPhone className="text-sm" /> {siteConfig.phone}
                </a>
              </li>
              <li>
                <a href={siteConfig.whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-primary-light/80 hover:text-white transition-colors">
                  <FaWhatsapp /> {siteConfig.whatsapp}
                </a>
              </li>
              <li>
                <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-primary-light/80 hover:text-white transition-colors">
                  <FaInstagram /> {siteConfig.instagramHandle}
                </a>
              </li>
              <li className="flex items-start gap-2 text-primary-light/80">
                <FaMapMarkerAlt className="mt-1 flex-shrink-0" />
                <span>{siteConfig.address}</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Horario</h4>
            <ul className="space-y-2">
              {siteConfig.hours.map((h) => (
                <li key={h.day} className="flex justify-between text-sm">
                  <span className="text-primary-light/80">{h.day}</span>
                  <span className={h.time === 'Cerrado' ? 'text-secondary' : 'text-white/80'}>{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-primary-light/60 text-sm">
            &copy; {new Date().getFullYear()} {siteConfig.fullName}. Todos los derechos reservados.
          </p>
          <p className="text-primary-light/60 text-sm flex items-center gap-1">
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-light hover:text-white transition-colors font-medium"
            >
              Axiom Software &amp; AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
