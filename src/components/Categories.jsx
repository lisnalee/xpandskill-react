import CategoryCard from './CategoryCard'
import { categories } from '../data'

function Categories() {
  return (
    <div className="p-5 md:p-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5">
        {categories.map((category) => (
          <CategoryCard key={category.id} {...category} />
        ))}
      </div>
    </div>
  )
}

export default Categories