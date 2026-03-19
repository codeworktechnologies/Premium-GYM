import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

export default function Gallery() {
  const { isDark } = useTheme()

  const images = [
    {
      url: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=90',
      title: 'Modern Equipment',
    },
    {
      url: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=800&q=90',
      title: 'Strength Training Zone',
    },
    {
      url: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&q=90',
      title: 'Cardio Area',
    },
    {
      url: 'https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=800&q=90',
      title: 'Leg Workout Area',
    },
    {
      url: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=800&q=90',
      title: 'Core Training',
    },
    {
      url: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=800&q=90',
      title: 'Pull-up Section',
    },
  ]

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
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } },
  }

  return (
    <section
      id="gallery"
      className={`py-20 ${
        isDark ? 'bg-dark' : 'bg-gray-50'
      } transition-colors duration-300`}
    >
      <div className="container-custom">
        
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Our Gym Gallery</h2>
          <p className="section-subtitle">
            Take a look inside our premium fitness environment
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {images.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="relative overflow-hidden rounded-xl h-64 md:h-72 cursor-pointer group"
            >
              {/* Image */}
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/70 transition duration-300 flex flex-col items-center justify-center">
                
                <motion.h3
                  initial={{ opacity: 0, y: 10 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  className="text-white text-lg font-bold mb-2"
                >
                  {item.title}
                </motion.h3>

                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileHover={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center border border-accent"
                >
                  <span className="text-accent text-xl">🔍</span>
                </motion.div>
              </div>

              {/* Border glow */}
              <div className="absolute inset-0 rounded-xl border border-transparent group-hover:border-accent/50 transition"></div>
            </motion.div>
          ))}
        </motion.div>

        {/* Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <button className="btn-secondary">
            Explore More Photos 📸
          </button>
        </motion.div>

      </div>
    </section>
  )
}