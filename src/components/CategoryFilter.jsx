import React from 'react'

const CategoryFilter = ({ categories, selectedCategory, onCategoryChange }) => {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onCategoryChange('all')}
        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
          selectedCategory === 'all'
            ? 'bg-accent text-white'
            : 'bg-dark-surface-alt text-dark-text-secondary hover:text-dark-text-primary hover:bg-gray-700'
        }`}
      >
        All Categories
      </button>
      {categories.map(category => (
        <button
          key={category.categoryId}
          onClick={() => onCategoryChange(category.name)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            selectedCategory === category.name
              ? 'bg-accent text-white'
              : 'bg-dark-surface-alt text-dark-text-secondary hover:text-dark-text-primary hover:bg-gray-700'
          }`}
        >
          {category.name}
        </button>
      ))}
    </div>
  )
}

export default CategoryFilter