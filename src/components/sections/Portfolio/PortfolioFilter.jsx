// src/components/sections/Portfolio/PortfolioFilter.jsx
import { motion } from 'framer-motion';

const PortfolioFilter = ({ categories, selectedCategory, onSelectCategory }) => {
  return (
    <div className="flex flex-wrap justify-center gap-4 mb-12">
      {categories.map((category, index) => (
        <motion.button
          key={category.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          onClick={() => onSelectCategory(category.id)}
          className={`relative px-6 py-3 rounded-full transition-all duration-300 overflow-hidden group ${
            selectedCategory === category.id
              ? 'text-black'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          {selectedCategory === category.id && (
            <motion.div
              layoutId="activeCategory"
              className="absolute inset-0 bg-gradient-gold"
              transition={{ type: 'spring', duration: 0.5 }}
            />
          )}
          <span className="relative z-10 flex items-center gap-2">
            {category.name}
            <span className={`text-xs ${
              selectedCategory === category.id ? 'text-black' : 'text-gold'
            }`}>
              ({category.count})
            </span>
          </span>
        </motion.button>
      ))}
    </div>
  );
};

export default PortfolioFilter;