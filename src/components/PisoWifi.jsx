const packages = [
  {
    name: 'Basic Package',
    price: '₱8,500',
    features: [
      'Piso WiFi Vendo Machine',
      'Basic Router',
      'Coin Slot System',
      'Free Installation',
      '1 Month Support',
    ],
    featured: false,
  },
  {
    name: 'Business Package',
    price: '₱15,000',
    features: [
      'Premium Vendo Machine',
      'High-Speed Router',
      'Advanced Coin System',
      'Voucher Printing',
      'Remote Monitoring',
      'Free Installation & Training',
      '3 Months Support',
    ],
    featured: true,
  },
  {
    name: 'Premium Package',
    price: '₱25,000',
    features: [
      'Professional Vendo Setup',
      'Enterprise Router',
      'Multi-Coin System',
      'Voucher + Code System',
      'Mobile App Control',
      'Data Analytics',
      'Free Installation & Training',
      '6 Months Support',
    ],
    featured: false,
  },
]

export default function PisoWifi() {
  return (
    <section id="pisowifi" className="py-20 px-4 bg-gradient-to-b from-white via-blue-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-4">
            💰 Start Your Business
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Piso WiFi Business Packages
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Start Your Piso WiFi Business Today! <span className="font-bold text-orange-600">Low investment, high returns!</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl p-8 transition-all duration-500 hover:-translate-y-3 ${
                pkg.featured
                  ? 'border-4 border-orange-500 shadow-2xl md:scale-105 transform'
                  : 'border-2 border-gray-200 shadow-xl hover:border-blue-500'
              }`}
            >
              {/* Background gradient for featured */}
              {pkg.featured && (
                <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-orange-50 rounded-2xl -z-10"></div>
              )}

              {/* Popular badge */}
              {pkg.featured && (
                <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-2 rounded-full font-bold text-sm shadow-lg flex items-center gap-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    MOST POPULAR
                  </div>
                </div>
              )}

              <div className="mt-4">
                <h3 className="text-3xl font-extrabold text-gray-900 mb-2 text-center">
                  {pkg.name}
                </h3>

                <div className="text-center mb-8">
                  <div className="text-5xl font-extrabold bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                    {pkg.price}
                  </div>
                  <div className="text-sm text-gray-500 mt-2">One-time payment</div>
                </div>

                <ul className="space-y-4 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-gray-700 leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`block text-center font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg ${
                    pkg.featured
                      ? 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white'
                      : 'bg-blue-600 hover:bg-blue-700 text-white'
                  }`}
                >
                  Get Started Now →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-6 py-3 rounded-full">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-semibold">All packages include FREE installation and training!</span>
          </div>
        </div>
      </div>
    </section>
  )
}
