export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-orange-500 font-bold text-xl mb-4">
              YG-Tech
            </h3>
            <p className="text-gray-400 mb-4">
              Your trusted partner for computers, Piso WiFi, and IT solutions in Lapu-lapu City, Cebu.
            </p>
            <div className="flex gap-4 text-3xl">
              <a
                href="https://www.facebook.com/profile.php?id=61578299602971"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-orange-500 transition-colors"
                title="Facebook"
              >
                📘
              </a>
              <a
                href="https://m.me/61578299602971"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-orange-500 transition-colors"
                title="Messenger"
              >
                💬
              </a>
              <a
                href="viber://chat?number=639075388018"
                className="text-gray-400 hover:text-orange-500 transition-colors"
                title="Viber"
              >
                📞
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-orange-500 font-bold text-xl mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {['Services', 'Products', 'Piso WiFi', 'Location', 'Contact'].map(
                (link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase().replace(' ', '')}`}
                      className="text-gray-400 hover:text-orange-500 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-orange-500 font-bold text-xl mb-4">Services</h3>
            <ul className="space-y-2">
              {[
                'Computer Sales',
                'Piso WiFi Setup',
                'IT Products',
                'Repair Services',
                'CCTV Installation',
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-orange-500 transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-orange-500 font-bold text-xl mb-4">
              Contact Info
            </h3>
            <ul className="space-y-2 text-gray-400">
              <li>📍 Lapu-lapu City, Cebu</li>
              <li>📞 09075388018</li>
              <li>📘 <a href="https://www.facebook.com/profile.php?id=61578299602971" target="_blank" rel="noopener noreferrer" className="hover:text-orange-500">Facebook Page</a></li>
              <li>⏰ Mon-Sat: 9AM-7PM</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; {currentYear} YG-Tech. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
