import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

export default function Hero() {
  const { isDark } = useTheme()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  }

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 1 } },
  }

  return (
    <section
      id="home"
      className={`min-h-screen flex items-center justify-center relative overflow-hidden transition-colors duration-300 ${isDark ? 'bg-gradient-to-r from-dark-light via-dark to-dark-light' : 'bg-gradient-to-r from-gray-50 via-white to-gray-50'}`}
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-20 left-10 w-72 h-72 ${isDark ? 'bg-accent/10' : 'bg-accent/5'} rounded-full blur-3xl`}></div>
        <div className={`absolute bottom-20 right-10 w-96 h-96 ${isDark ? 'bg-accent/5' : 'bg-accent/3'} rounded-full blur-3xl`}></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              variants={itemVariants}
              className={`text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight ${isDark ? 'text-white' : 'text-gray-900'}`}
            >
              <span>Transform Your</span>{' '}
              <span className="text-accent">Body Today</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className={`text-lg md:text-2xl mb-8 leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
            >
              Join thousands of fitness enthusiasts at FitZone Gym. Experience world-class equipment,
              expert trainers, and achieve your fitness goals with us.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button className="btn-primary text-sm md:text-base py-2 md:py-3">Join Now</button>
              <button className="btn-secondary text-sm md:text-base py-2 md:py-3">Learn More</button>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-2 md:gap-4 mt-12"
            >
              <div>
                <p className="text-2xl md:text-4xl font-bold text-accent">5000+</p>
                <p className={`text-xs md:text-base ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Members</p>
              </div>
              <div>
                <p className="text-2xl md:text-4xl font-bold text-accent">50+</p>
                <p className={`text-xs md:text-base ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Trainers</p>
              </div>
              <div>
                <p className="text-2xl md:text-4xl font-bold text-accent">24/7</p>
                <p className={`text-xs md:text-base ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Open</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            variants={imageVariants}
            initial="hidden"
            animate="visible"
            className="relative"
          >
            <div className="relative w-full aspect-square rounded-xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=1000&q=85"
                alt="Gym hero"
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 ${isDark ? 'bg-gradient-to-t from-dark/50 to-transparent' : 'bg-gradient-to-t from-white/30 to-transparent'}`}></div>
            </div>
            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -15, 0], rotate: [0, 2, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-6 -left-6 bg-accent text-black px-6 py-3 rounded-lg font-bold shadow-2xl hover:shadow-3xl"
            >
              Best Rates
            </motion.div>
            <motion.div
              animate={{ y: [0, 15, 0], rotate: [0, -2, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
              className="absolute top-10 -right-6 bg-accent text-black px-6 py-3 rounded-lg font-bold shadow-2xl hover:shadow-3xl"
            >
              Modern Gym
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="text-accent text-sm">Scroll to explore</div>
        <div className="text-accent mt-2">↓</div>
      </motion.div>
    </section>
  )
}
