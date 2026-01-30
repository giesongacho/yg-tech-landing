const features = [
  {
    icon: '💰',
    title: 'Affordable Prices',
    description: 'Best prices in town with flexible payment options',
  },
  {
    icon: '✅',
    title: 'Quality Products',
    description: '100% genuine and tested products from trusted brands',
  },
  {
    icon: '🛡️',
    title: 'Warranty Included',
    description: 'All products come with warranty and after-sales support',
  },
  {
    icon: '⚡',
    title: 'Fast Service',
    description: 'Quick installation and efficient repair services',
  },
  {
    icon: '👨‍💼',
    title: 'Expert Technicians',
    description: 'Experienced and certified IT professionals',
  },
  {
    icon: '📞',
    title: '24/7 Support',
    description: 'Always available to help with your IT needs',
  },
]

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-blue-600 mb-12">
          Why Choose Us?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 hover:bg-white rounded-xl transition-all duration-300"
            >
              <div className="text-6xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-blue-600 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
