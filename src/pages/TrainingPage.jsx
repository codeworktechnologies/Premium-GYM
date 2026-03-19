import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import { Dumbbell, Flame, Users, Clock, Award, CheckCircle } from 'lucide-react'

export default function TrainingPage() {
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
      features: ['Personalized Plans', 'Expert Coaching', 'Progress Tracking', 'Nutrition Advice'],
      color: 'text-red-500',
      bgColor: 'bg-red-500/10',
      price: '$99/month'
    },
    {
      icon: Flame,
      title: 'Cardio Training',
      description: 'Improve cardiovascular health with our advanced cardio machines and training programs.',
      features: ['HIIT Programs', 'Endurance Training', 'Fat Burning', 'Heart Health'],
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
      price: '$79/month'
    },
    {
      icon: Users,
      title: 'Personal Coaching',
      description: 'Get personalized workout plans from certified trainers tailored to your goals.',
      features: ['1-on-1 Sessions', 'Custom Plans', 'Form Correction', 'Motivation'],
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      price: '$149/month'
    },
  ]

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
            <h1 className="section-title">Training Programs</h1>
            <p className="section-subtitle">
              Choose the perfect training program for your fitness level and goals
            </p>
          </motion.div>
        </div>
      </section>

      {/* Programs Section */}
      <section className={`py-20 ${isDark ? 'bg-dark' : 'bg-gray-50'} transition-colors duration-300`}>
        <div className="container-custom">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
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
                    <h3 className="text-2xl font-bold mb-4 group-hover:text-accent transition-colors duration-300">
                      {program.title}
                    </h3>
                    <p className={`${isDark ? 'text-gray-400 group-hover:text-gray-300' : 'text-gray-600 group-hover:text-gray-800'} transition-colors duration-300 mb-6`}>
                      {program.description}
                    </p>

                    {/* Features */}
                    <div className="space-y-3 mb-6">
                      {program.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                          <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Price */}
                    <div className="mb-6">
                      <p className="text-2xl font-bold text-accent">{program.price}</p>
                    </div>

                    {/* CTA Button */}
                    <button className="w-full btn-primary">Get Started</button>
                  </div>

                  {/* Border animation */}
                  <div className={`absolute inset-0 rounded-lg border-2 border-accent scale-0 group-hover:scale-100 transition-transform duration-300 origin-center pointer-events-none`}></div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className={`py-20 ${isDark ? 'bg-dark-light' : 'bg-white'} transition-colors duration-300`}>
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">How Our Training Works</h2>
            <p className="section-subtitle">
              Simple steps to achieve your fitness goals
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-4 gap-6"
          >
            {[
              { step: '1', title: 'Assessment', desc: 'We evaluate your fitness level and goals' },
              { step: '2', title: 'Plan', desc: 'Create a customized training plan for you' },
              { step: '3', title: 'Train', desc: 'Follow your plan with expert guidance' },
              { step: '4', title: 'Track', desc: 'Monitor progress and adjust as needed' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                className={`text-center p-6 rounded-lg ${isDark ? 'bg-dark' : 'bg-gray-50'}`}
              >
                <div className="w-12 h-12 rounded-full bg-accent text-black flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </motion.div>
  )
}
