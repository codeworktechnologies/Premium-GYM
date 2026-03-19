import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function About() {
  const { isDark } = useTheme()

  const features = [
    'Modern imported gym equipment',
    'Certified personal trainers',
    '24/7 open gym access',
    'Custom diet & nutrition plans',
    'Friendly fitness community',
    'Progress tracking & guidance',
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  }

  return (
    <section
      id="about"
      className={`py-20 ${
        isDark ? 'bg-dark-light' : 'bg-white'
      } transition-colors duration-300`}
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative w-full aspect-square rounded-xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=1000&q=90"
                alt="Modern Gym"
                className="w-full h-full object-cover"
              />
              <div
                className={`absolute inset-0 ${
                  isDark
                    ? 'bg-gradient-to-r from-black/60 to-transparent'
                    : 'bg-gradient-to-r from-white/30 to-transparent'
                }`}
              ></div>
            </div>

            {/* Floating stats */}
            <motion.div
              animate={{
                y: [0, -20, 0],
                boxShadow: [
                  '0 10px 30px rgba(255,165,0,0.2)',
                  '0 20px 50px rgba(255,165,0,0.4)',
                  '0 10px 30px rgba(255,165,0,0.2)',
                ],
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-4 -right-4 bg-accent text-black px-8 py-4 rounded-lg shadow-2xl"
            >
              <p className="text-2xl font-bold">12+</p>
              <p className="text-sm font-semibold">Years Experience</p>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2
              className={`text-4xl md:text-5xl font-bold mb-6 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}
            >
              About <span className="text-accent">Our Gym</span>
            </h2>

            <p
              className={`text-lg mb-8 leading-relaxed ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}
            >
              We are more than just a gym — we are a transformation hub. Our
              mission is to help you build strength, confidence, and a healthier
              lifestyle. With world-class equipment, expert trainers, and a
              motivating environment, we make your fitness journey powerful and
              enjoyable.
            </p>

            <p
              className={`text-md mb-8 ${
                isDark ? 'text-gray-500' : 'text-gray-500'
              }`}
            >
              Whether you're a beginner or an athlete, we provide personalized
              training programs tailored to your goals — weight loss, muscle
              gain, or overall fitness.
            </p>

            {/* Features */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-accent" />
                  </div>
                  <span
                    className={
                      isDark ? 'text-gray-300' : 'text-gray-700'
                    }
                  >
                    {feature}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <button className="btn-primary">
                Join Now 🚀
              </button>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}