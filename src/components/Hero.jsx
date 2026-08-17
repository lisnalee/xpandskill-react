function Hero() {
  return (
    <section className="relative flex h-[500px] md:h-[600px]">
      <div className="absolute z-10 left-5 right-5 pt-10 max-w-full
                  md:left-16 md:right-auto md:pt-48 md:max-w-xl">
        <span className="tag">Certified Skills</span>
        <h1 className="pt-3 md:pt-5 text-3xl md:text-5xl font-semibold leading-normal">
          Xpand Your Skills. <br /> Master Your Future
        </h1>
        <p className="text-neutral-600 py-4">
          Unlock unlimited learning from thousands of courses taught by industry experts. Flexible, accessible, and designed for growth.
        </p>
        <button className="primary-button">Find Courses</button>
      </div>

      <div className="absolute inset-0 z-0 h-full overflow-hidden">
        <img
          src="/images/xpandskill-herobanner.png"
          alt="Online learning with EduLiz"
          className="w-full h-full object-cover block"
        />
      </div>
    </section>
  )
}

export default Hero