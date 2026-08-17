function CategoryCard({ icon, title, description }) {
  return (
    <div className="bg-orange-100 rounded-2xl p-4">
      <img src={icon} alt={title} className="w-10" />
      <h2 className="text-xl mt-2">{title}</h2>
      <p className="text-neutral-600">{description}</p>
    </div>
  )
}

export default CategoryCard