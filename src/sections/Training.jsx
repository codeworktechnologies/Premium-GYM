import { motion } from 'framer-motion'
import { Dumbbell, Flame, Users } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function Training() {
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

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  const programs = [
    {
      icon: Dumbbell,
      title: 'Weight Training',
      description: 'Build strength and muscle with professional guidance and state-of-the-art equipment.',
      color: 'text-red-500',
      bgColor: 'bg-red-500/10',
    },
    {
      icon: Flame,
      title: 'Cardio Training',
      description: 'Improve cardiovascular health with our advanced cardio machines and training programs.',
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
    },
    {
      icon: Users,
      title: 'Personal Coaching',
      description: 'Get personalized workout plans from certified trainers tailored to your goals.',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
  ]

  return (
    <section id="training" className={`py-20 ${isDark ? 'bg-dark' : 'bg-gray-50'} transition-colors duration-300`}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Our Training Programs</h2>
          <p className="section-subtitle">
            Choose the program that suits your fitness goals
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {programs.map((program, index) => {
            const IconComponent = program.icon
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.3 },
                }}
                className={`group relative ${isDark ? 'bg-dark-light' : 'bg-white'} rounded-xl p-8 ${isDark ? 'border-gray-700' : 'border-gray-200'} border hover:${isDark ? 'border-accent/50' : 'border-accent'} transition-all duration-300 overflow-hidden shadow-lg hover:shadow-2xl`}
              >
                {/* Background gradient on hover */}
                <div className={`absolute inset-0 ${program.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`w-16 h-16 ${program.bgColor} rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className={`${program.color} w-8 h-8`} />
                  </div>

                  {/* Content */}
                  <h3 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white group-hover:text-accent' : 'text-gray-900 group-hover:text-accent'} transition-colors duration-300`}>
                    {program.title}
                  </h3>
                  <p className={`${isDark ? 'text-gray-400 group-hover:text-gray-300' : 'text-gray-600 group-hover:text-gray-800'} transition-colors duration-300 mb-6`}>
                    {program.description}
                  </p>

                  {/* Learn more link */}
                  <div className="flex items-center text-accent font-semibold group-hover:gap-3 gap-2 transition-all duration-300">
                    <span>Learn More</span>
                    <span className="text-xl group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </div>
                </div>

                {/* Border animation */}
                <div className="absolute inset-0 rounded-lg border-2 border-accent scale-0 group-hover:scale-100 transition-transform duration-300 origin-center"></div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className={isDark ? 'text-gray-400 mb-6' : 'text-gray-600 mb-6'}>Ready to start your fitness journey?</p>
          <button className="btn-primary">Choose Your Program</button>
        </motion.div>
      </div>
    </section>
  )
}
