import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import Contact from '../sections/Contact'

export default function ContactPage() {
  const { isDark } = useTheme()

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className={`${isDark ? 'bg-dark text-white' : 'bg-gray-50 text-gray-900'}`}
    >
      {/* Hero Section */}
      <section className={`py-20 ${isDark ? 'bg-dark-light' : 'bg-white'} transition-colors duration-300`}>
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="section-title">Contact Us</h1>
            <p className="section-subtitle">
              Ready to start your fitness journey? Get in touch with us today!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <Contact />
    </motion.div>
  )
}
