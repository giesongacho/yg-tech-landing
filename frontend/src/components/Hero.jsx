export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 text-white py-20 px-4 sm:py-28 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-400 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <div className="inline-block mb-4 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
          <span className="text-sm font-medium">🖥️ Your Trusted Tech Partner</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
          Quality Computers,
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
            Affordable Prices!
          </span>
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl mb-10 opacity-90 max-w-3xl mx-auto leading-relaxed">
          Your One-Stop Shop for Computers, Piso WiFi, and IT Products in <span className="font-semibold">Lapu-lapu City, Cebu</span>.
          Quality products, expert service, and unbeatable prices.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#contact"
            className="group bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-4 px-10 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-orange-500/50 w-full sm:w-auto"
          >
            <span className="flex items-center justify-center gap-2">
              Contact Us Now
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </a>
          <a
            href="#pisowifi"
            className="group bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-bold py-4 px-10 rounded-xl transition-all duration-300 transform hover:scale-105 border-2 border-white/30 hover:border-white/50 w-full sm:w-auto"
          >
            <span className="flex items-center justify-center gap-2">
              Start Piso WiFi Business
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </a>
        </div>

        {/* Trust indicators */}
        <div className="mt-12 pt-8 border-t border-white/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold mb-1">500+</div>
              <div className="text-sm opacity-75">Happy Customers</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-1">5★</div>
              <div className="text-sm opacity-75">Customer Rating</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-1">3+</div>
              <div className="text-sm opacity-75">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-1">24/7</div>
              <div className="text-sm opacity-75">Support Available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
