import FeatureCard from './FeatureCard'
import { features } from '../data'

function Features() {
  return (
    <section className="bg-yellow-50 pt-16">
      <h2 className="text-center text-2xl">Why Choose XpandSkill?</h2>
      <ul className="flex flex-wrap justify-center gap-6 md:gap-7 px-5 md:px-16 pt-10 pb-16">
        {features.map((feature) => (
          <FeatureCard key={feature.id} {...feature} />
        ))}
      </ul>
    </section>
  )
}

export default Features