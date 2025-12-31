export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10 mt-16">
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {/* Brand */}
          <div>
            <h1 className="text-2xl font-bold">BookStore</h1>
            <p className="text-gray-400 mt-3">
              Your modern online bookstore. Browse, discover and enjoy reading.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-xl font-semibold mb-3">Quick Links</h2>
            <ul className="space-y-2 text-gray-300">
              <li><a href="/" className="hover:text-white">Home</a></li>
              <li><a href="/shop" className="hover:text-white">Shop</a></li>
              <li><a href="/services" className="hover:text-white">Services</a></li>
              <li><a href="/contact" className="hover:text-white">Contact</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h2 className="text-xl font-semibold mb-3">Support</h2>
            <ul className="space-y-2 text-gray-300">
              <li>Email: support@bookstore.com</li>
              <li>Phone: +961 6309 2839</li>
              <li>Address: Beirut, Lebanon</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="text-center text-gray-500 mt-10">
          © {new Date().getFullYear()} BookStore. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}
