import Button from './Button'

function Header() {
  return (
    <header className="sticky top-0 bg-yellow-50 px-16 py-6">
      <div className="flex items-center justify-between">
        <div className="logo">
          <img src="/images/XPandSkill.png" className="w-48" alt="xpand skill logo" />
        </div>

        <div className="flex items-center justify-between gap-8">
          <a href="index.html" className="hover:text-orange-500">Home</a>
          <a href="courses.html" className="hover:text-orange-500">Courses</a>
          <a href="blog.html" className="hover:text-orange-500">Blog</a>
          <a href="contact.html" className="hover:text-orange-500">Contact</a>
        </div>

        <Button text="Sign Up" />
      </div>
    </header>
  )
}

export default Header