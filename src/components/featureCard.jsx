function FeatureCard({ icon, title, description }) {
  return (
    <li className="flex flex-col items-center w-full sm:w-[45%] md:w-56">
      <img src={icon} alt={title} className="w-10" />
      <h3 className="text-center">{title}</h3>
      <p className="text-center text-neutral-500">{description}</p>
    </li>
  )
}

export default FeatureCard