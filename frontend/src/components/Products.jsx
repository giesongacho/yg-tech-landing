const products = [
  {
    icon: '🖥️',
    name: 'Gaming Desktop PC',
    description: 'High-performance gaming setup with latest graphics card',
    price: '₱35,000',
  },
  {
    icon: '💻',
    name: 'Office Laptop',
    description: 'Perfect for work, school, and everyday use',
    price: '₱18,000',
  },
  {
    icon: '📡',
    name: 'Piso WiFi Machine',
    description: 'Complete package ready for business',
    price: '₱8,500',
  },
  {
    icon: '🖨️',
    name: 'All-in-One Printer',
    description: 'Print, scan, and copy with WiFi connectivity',
    price: '₱6,500',
  },
  {
    icon: '📹',
    name: 'CCTV Package',
    description: '4-camera security system with installation',
    price: '₱12,000',
  },
  {
    icon: '⌨️',
    name: 'Gaming Peripherals Set',
    description: 'RGB keyboard, mouse, and headset bundle',
    price: '₱3,500',
  },
]

export default function Products() {
  return (
    <section id="products" className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-orange-100 text-orange-600 rounded-full text-sm font-semibold mb-4">
            Best Deals
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Featured Products
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Top-quality products at unbeatable prices
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
            >
              <div className="relative h-56 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-purple-400/10 group-hover:scale-110 transition-transform duration-700"></div>
                <div className="text-8xl transform group-hover:scale-125 transition-transform duration-500 relative z-10">
                  {product.icon}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{product.description}</p>

                <div className="flex items-center justify-between mb-4">
                  <div className="text-4xl font-extrabold bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                    {product.price}
                  </div>
                  <div className="text-sm text-gray-500">Starting at</div>
                </div>

                <a
                  href="#contact"
                  className="block text-center bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Inquire Now →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
