import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Show success message
    alert('Thank you for your message! We will contact you soon.')
    // Reset form
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: '',
      message: '',
    })
    console.log('Form submitted:', formData)
  }

  return (
    <section id="contact" className="py-16 px-4 bg-white">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-blue-600 mb-4">
          Contact Us
        </h2>
        <p className="text-center text-gray-600 mb-12">
          Have questions? Send us a message and we'll get back to you soon!
        </p>
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-8">
          <div className="mb-6">
            <label
              htmlFor="name"
              className="block text-blue-600 font-semibold mb-2"
            >
              Full Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none transition-colors"
            />
          </div>
          <div className="mb-6">
            <label
              htmlFor="phone"
              className="block text-blue-600 font-semibold mb-2"
            >
              Phone Number *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none transition-colors"
            />
          </div>
          <div className="mb-6">
            <label
              htmlFor="email"
              className="block text-blue-600 font-semibold mb-2"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none transition-colors"
            />
          </div>
          <div className="mb-6">
            <label
              htmlFor="service"
              className="block text-blue-600 font-semibold mb-2"
            >
              Service Interested In
            </label>
            <select
              id="service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none transition-colors"
            >
              <option value="">Select a service...</option>
              <option value="computers">Computers</option>
              <option value="pisowifi">Piso WiFi</option>
              <option value="it-products">IT Products</option>
              <option value="repair">Repair Services</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="mb-6">
            <label
              htmlFor="message"
              className="block text-blue-600 font-semibold mb-2"
            >
              Message *
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="5"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none transition-colors resize-vertical"
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  )
}
