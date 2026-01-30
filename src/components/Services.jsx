const services = [
  {
    icon: '💻',
    title: 'Computers',
    items: [
      'Desktop PC (Gaming, Office, School)',
      'Laptop Sales',
      'Custom PC Build & Assembly',
      'PC Upgrades',
    ],
  },
  {
    icon: '📡',
    title: 'Piso WiFi',
    items: [
      'Piso WiFi Vending Machines',
      'Complete Setup & Installation',
      'Business Packages',
      'Technical Support',
    ],
  },
  {
    icon: '🖱️',
    title: 'IT Products',
    items: [
      'Computer Accessories',
      'Networking Equipment',
      'Printers & Supplies',
      'CCTV Systems',
    ],
  },
  {
    icon: '🔧',
    title: 'Repair Services',
    items: [
      'Computer Repair',
      'Laptop Repair',
      'Phone Repair',
      'Software Installation',
      'Data Recovery',
    ],
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-4">
            What We Offer
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive tech solutions for your business and personal needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border-2 border-gray-100 hover:border-blue-500 relative overflow-hidden"
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative z-10">
                <div className="text-6xl mb-6 text-center transform group-hover:scale-110 transition-transform duration-500">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center group-hover:text-blue-600 transition-colors">
                  {service.title}
                </h3>
                <ul className="space-y-3">
                  {service.items.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-orange-500 font-bold mr-3 mt-1 text-lg">✓</span>
                      <span className="text-gray-700 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Corner decoration */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500/10 to-transparent rounded-bl-full"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
