
function CourseCard({ image, alt, title, instructor, stars, rating, price }) {
   return (
      <div className="course bg-white p-8 space-y-4 shadow-lg rounded-md h-fit">
     <img className="w-full h-48 object-cover rounded-md" src={image} alt={alt}/>
     <h3 className="text-xl">{title}</h3>
     <p className="intsructor text-neutral-500">{instructor}</p>
     <div className="rating">
       <span className="stars text-yellow-400">{stars}</span>
       <span className="rating-number">{rating}</span>
     </div>
     <p className="course-price">{price}</p>
     <button className="primary-button w-full">Buy Now</button>
   </div>
   )
}


export default CourseCard
