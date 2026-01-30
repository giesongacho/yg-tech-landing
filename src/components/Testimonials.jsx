const testimonials = [
  {
    text: 'Best computer shop in town! Got my gaming PC here at a great price. The staff was very helpful and knowledgeable.',
    author: 'Mark Santos',
    rating: 5,
  },
  {
    text: 'Started my Piso WiFi business with their help. Now earning ₱500-800 daily! Highly recommended!',
    author: 'Maria Cruz',
    rating: 5,
  },
  {
    text: 'Fast and reliable repair service. They fixed my laptop in just 2 hours. Very professional!',
    author: 'John Reyes',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-blue-600 mb-12">
          What Our Customers Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="text-orange-500 text-2xl mb-4">
                {'⭐'.repeat(testimonial.rating)}
              </div>
              <p className="text-gray-600 italic mb-4">"{testimonial.text}"</p>
              <p className="text-blue-600 font-bold">- {testimonial.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
