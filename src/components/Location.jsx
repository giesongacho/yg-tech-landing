export default function Location() {
  return (
    <section id="location" className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-blue-600 mb-12">
          Visit Our Store
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold text-blue-600 mb-6">
              Store Information
            </h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="text-3xl text-orange-500 flex-shrink-0">📍</span>
                <div>
                  <h4 className="font-bold text-gray-800 mb-1">Address:</h4>
                  <p className="text-gray-600">
                    Lapu-lapu City, Cebu
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-3xl text-orange-500 flex-shrink-0">📞</span>
                <div>
                  <h4 className="font-bold text-gray-800 mb-1">Phone:</h4>
                  <p className="text-gray-600">09075388018</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-3xl text-orange-500 flex-shrink-0">⏰</span>
                <div>
                  <h4 className="font-bold text-gray-800 mb-1">Store Hours:</h4>
                  <p className="text-gray-600">
                    Monday - Saturday: 9:00 AM - 7:00 PM
                    <br />
                    Sunday: 10:00 AM - 5:00 PM
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-3xl text-orange-500 flex-shrink-0">📱</span>
                <div>
                  <h4 className="font-bold text-gray-800 mb-1">Social Media:</h4>
                  <p className="text-gray-600">
                    <a href="https://www.facebook.com/profile.php?id=61578299602971" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                      Facebook Page
                    </a>
                    <br />
                    Viber: 09075388018
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex flex-col items-center justify-center p-8 min-h-[400px]">
            <div className="text-7xl mb-4">🗺️</div>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 font-semibold text-lg underline"
            >
              View on Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
