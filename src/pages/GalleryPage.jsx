import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import { useState } from 'react'

export default function GalleryPage() {
  const { isDark } = useTheme()
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = ['all', 'cardio', 'weights', 'yoga', 'facilities']

  const galleryItems = [
    {
      id: 1,
      category: 'cardio',
      title: 'Advanced Cardio Zone',
      image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=1200&q=90',
    },
    {
      id: 2,
      category: 'weights',
      title: 'Heavy Weight Training',
      image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=1200&q=90',
    },
    {
      id: 3,
      category: 'yoga',
      title: 'Peaceful Yoga Studio',
      image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=1200&q=90',
    },
    {
      id: 4,
      category: 'weights',
      title: 'Strength Training Area',
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=1200&q=90',
    },
    {
      id: 5,
      category: 'cardio',
      title: 'Treadmill Section',
      image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=1200&q=90',
    },
    {
      id: 6,
      category: 'facilities',
      title: 'Modern Gym Interior',
      image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1200&q=90',
    },
    {
      id: 7,
      category: 'yoga',
      title: 'Group Fitness Classes',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1200&q=90',
    },
    {
      id: 8,
      category: 'facilities',
      title: 'Premium Locker Room',
      image: 'https://images.unsplash.com/photo-1554284126-aa88f22d8b74?w=1200&q=90',
    },
    {
    id: 9,
    category: 'weights',
    title: 'Powerlifting Zone',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200&q=90',
  },
  ]

  const filteredItems =
    selectedCategory === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory)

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
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className={`${isDark ? 'bg-dark text-white' : 'bg-gray-50 text-gray-900'}`}
    >
      {/* Hero */}
      <section className={`py-20 ${isDark ? 'bg-dark-light' : 'bg-white'}`}>
        <div className="container-custom text-center">
          <h1 className="section-title">Our Premium Gym</h1>
          <p className="section-subtitle">
            Explore our modern fitness environment and world-class facilities
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="py-10">
        <div className="container-custom flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full capitalize font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-accent text-black'
                  : isDark
                  ? 'bg-dark-light text-gray-300'
                  : 'bg-white border'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="py-16">
        <div className="container-custom grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              whileHover={{ scale: 1.05 }}
              className="relative rounded-xl overflow-hidden h-72 group shadow-lg"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/70 flex flex-col items-center justify-center transition">
                <h3 className="text-white text-lg font-bold mb-2">
                  {item.title}
                </h3>
                <span className="text-accent text-2xl">🔍</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className={`py-20 ${isDark ? 'bg-dark-light' : 'bg-white'}`}>
        <div className="container-custom grid md:grid-cols-4 gap-6 text-center">
          {[
            { number: '50+', label: 'Equipment Types' },
            { number: '10000+', label: 'Sq Ft Area' },
            { number: '24/7', label: 'Open' },
            { number: '5000+', label: 'Members' },
          ].map((stat, i) => (
            <div key={i}>
              <p className="text-3xl font-bold text-accent">
                {stat.number}
              </p>
              <p className="text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  )
}