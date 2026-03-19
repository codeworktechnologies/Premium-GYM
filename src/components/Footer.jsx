import { motion } from 'framer-motion'
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function Footer() {
  const { isDark } = useTheme()
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  }

  const currentYear = new Date().getFullYear()

  const sections = [
    {
      title: 'Quick Links',
      links: ['Home', 'Programs', 'About', 'Contact'],
    },
    {
      title: 'Membership',
      links: ['Plans', 'Benefits', 'Join Now', 'Renew'],
    },
    {
      title: 'Support',
      links: ['FAQ', 'Contact Us', 'Privacy Policy', 'Terms'],
    },
  ]

  const socialLinks = [
    { icon: Facebook, label: 'Facebook' },
    { icon: Instagram, label: 'Instagram' },
    { icon: Twitter, label: 'Twitter' },
    { icon: Youtube, label: 'YouTube' },
  ]

  return (
    <footer className={`${isDark ? 'bg-dark-light border-gray-700' : 'bg-white border-gray-200'} border-t transition-colors duration-300`}>
      <div className="container-custom py-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
        >
          {/* Brand Section */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center mb-4">
              <span className="text-2xl font-bold text-accent">FitZone</span>
              <span className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'} ml-2`}>Gym</span>
            </div>
            <p className={`text-sm mb-6 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Transform your body and mind with FitZone Gym. Your journey to fitness starts here.
            </p>
            <div className="flex gap-4">
              {socialLinks.map(({ icon: Icon, label }) => (
                <motion.a
                  key={label}
                  href="#"
                  whileHover={{ scale: 1.2, rotateZ: 10 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-full bg-accent/10 hover:bg-accent hover:text-black text-accent flex items-center justify-center transition-all duration-300"
                  title={label}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links Sections */}
          {sections.map((section, index) => (
            <motion.div key={index} variants={itemVariants}>
              <h3 className={`font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className={`${isDark ? 'text-gray-400 hover:text-accent' : 'text-gray-600 hover:text-accent'} transition-colors duration-300 text-sm`}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className={`h-px ${isDark ? 'bg-gradient-to-r from-transparent via-gray-700 to-transparent' : 'bg-gradient-to-r from-transparent via-gray-300 to-transparent'} my-8`}
        ></motion.div>

        {/* Bottom Section */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className={`flex flex-col md:flex-row justify-between items-center text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
        >
          <p>&copy; {currentYear} FitZone Gym. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className={`${isDark ? 'hover:text-accent' : 'hover:text-accent'} transition-colors duration-300`}>
              Privacy Policy
            </a>
            <a href="#" className={`${isDark ? 'hover:text-accent' : 'hover:text-accent'} transition-colors duration-300`}>
              Terms of Service
            </a>
            <a href="#" className={`${isDark ? 'hover:text-accent' : 'hover:text-accent'} transition-colors duration-300`}>
              Cookie Settings
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll to top button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        whileHover={{ y: -5 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-accent text-black flex items-center justify-center font-bold hover:shadow-lg transition-all duration-300 z-40"
      >
        ↑
      </motion.button>
    </footer>
  )
}
