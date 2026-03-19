import { motion } from 'framer-motion'
import Hero from '../sections/Hero'
import Training from '../sections/Training'
import ExercisesSection from '../sections/ExercisesSection'
import About from '../sections/About'
import Gallery from '../sections/Gallery'
import { useTheme } from '../context/ThemeContext'

export default function HomePage() {
  const { isDark } = useTheme()

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className={`${isDark ? 'bg-dark text-white' : 'bg-gray-50 text-gray-900'}`}
    >
      <Hero />
      <Training />
      <ExercisesSection />
      <About />
      <Gallery />
    </motion.div>
  )
}
