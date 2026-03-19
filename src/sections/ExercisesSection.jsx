import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { useState } from "react";
import { Zap, Heart, Dumbbell, Flame, Activity, Search } from "lucide-react";

export default function ExercisesSection() {
  const { isDark } = useTheme();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const exercises = [
    {
      id: 1,
      name: "Bench Press",
      category: "Strength",
      icon: Dumbbell,
      image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&q=90",
      description: "Primary chest, shoulders, and triceps workout.",
      benefits: ["Builds chest", "Upper body strength", "Improves metabolism"],
      sets: "3-4",
      reps: "8-12",
      difficulty: "Intermediate",
      color: "text-red-500",
      bgColor: "bg-red-500/10",
    },
    {
      id: 2,
      name: "Deadlifts",
      category: "Strength",
      icon: Zap,
      image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=800&q=90",
      description: "Full body compound exercise.",
      benefits: ["Full strength", "Core engagement", "Burn calories"],
      sets: "3-5",
      reps: "5-8",
      difficulty: "Advanced",
      color: "text-yellow-500",
      bgColor: "bg-yellow-500/10",
    },
    {
      id: 3,
      name: "Squats",
      category: "Strength",
      icon: Flame,
      image: "https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=800&q=90",
      description: "Master leg exercise for quad and glute development.",
      benefits: ["Strengthens legs", "Builds glutes", "Improves mobility"],
      sets: "3-4",
      reps: "10-15",
      difficulty: "Intermediate",
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
    },
    {
      id: 4,
      name: "Running",
      category: "Cardio",
      icon: Heart,
      image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&q=90",
      description: "High-intensity cardio for cardiovascular health.",
      benefits: ["Burn fat", "Heart health", "Endurance"],
      sets: "20-30 min",
      reps: "-",
      difficulty: "Beginner",
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      id: 5,
      name: "Plank Hold",
      category: "Core",
      icon: Activity,
      image: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=800&q=90",
      description: "Isometric core exercise for abdominal strength.",
      benefits: ["Strengthens core", "Improves posture", "Prevents injury"],
      sets: "3 sets",
      reps: "30-60 sec",
      difficulty: "Beginner",
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
    {
      id: 6,
      name: "Pull Ups",
      category: "Upper Body",
      icon: Dumbbell,
      image: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=800&q=90",
      description: "Bodyweight exercise for back and biceps.",
      benefits: ["Builds back", "Improves grip", "Bodyweight strength"],
      sets: "3-4",
      reps: "8-12",
      difficulty: "Advanced",
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
  ];

  const categories = ["All", "Strength", "Cardio", "Core", "Upper Body"];

  const filteredExercises = exercises.filter((ex) => {
    return (
      (category === "All" || ex.category === category) &&
      ex.name.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <section
      className={`py-20 ${
        isDark ? "bg-dark" : "bg-gray-50"
      } transition-colors duration-300`}
    >
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="section-title mb-4">Exercise Guide</h2>
          <p className="section-subtitle">
            Master these fundamental exercises to transform your fitness
          </p>
        </motion.div>

        {/* Search + Filter */}
        <div
          className={`flex flex-col md:flex-row gap-4 mb-10 justify-between items-center ${
            isDark ? "bg-dark-light" : "bg-white"
          } p-6 rounded-xl shadow-md`}
        >
          {/* Search */}
          <div className="relative w-full md:w-1/3">
            <Search
              className="absolute left-3 top-3 text-gray-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Search exercise..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={`w-full pl-10 pr-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-accent ${
                isDark
                  ? "bg-dark border-gray-700 text-white"
                  : "bg-gray-50 border-gray-300 text-gray-900"
              }`}
            />
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 flex-wrap">
            {categories.map((cat, i) => (
              <button
                key={i}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
                  category === cat
                    ? "bg-accent text-black"
                    : isDark
                    ? "bg-gray-700 text-white hover:bg-gray-600"
                    : "bg-gray-200 text-gray-900 hover:bg-gray-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredExercises.map((ex) => {
            const Icon = ex.icon;
            return (
              <motion.div
                key={ex.id}
                whileHover={{ y: -8 }}
                className={`rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition ${
                  isDark ? "bg-dark-light border border-gray-700" : "bg-white"
                }`}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden group">
                  <img
                    src={ex.image}
                    alt={ex.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                  <span
                    className={`absolute top-4 right-4 ${ex.bgColor} ${ex.color} px-3 py-1 rounded-full text-xs font-bold`}
                  >
                    {ex.difficulty}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{ex.name}</h3>
                  <p className="text-sm text-gray-500 mb-4">
                    {ex.description}
                  </p>

                  <div className="flex justify-between text-sm mb-4">
                    <span>Sets: {ex.sets}</span>
                    <span>Reps: {ex.reps}</span>
                  </div>

                  <ul className="text-xs space-y-1 mb-4">
                    {ex.benefits.map((b, i) => (
                      <li key={i}>• {b}</li>
                    ))}
                  </ul>

                  <Icon className={`${ex.color} w-6 h-6`} />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Empty */}
        {filteredExercises.length === 0 && (
          <p className="text-center mt-10 text-gray-500">
            No exercises found 😢
          </p>
        )}
      </div>
    </section>
  );
}