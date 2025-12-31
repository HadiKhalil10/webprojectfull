// Services page
export default function Services() {
  return (
    <div className="min-h-screen bg-white text-gray-800 px-6 py-16">

      {/* // Header section */}
      <section className="text-center max-w-3xl mx-auto mb-20">
        <h1 className="text-5xl font-extrabold mb-6 text-gray-800">
          {/* Our Services */}
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          Bookstyle offers a smooth and modern book-shopping experience with
          features designed to help you explore, discover, and purchase books easily.
        </p>
      </section>

      {/* // Services grid */}
      <section className="relative max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-20">
      
        {/* // Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50 via-white to-blue-50 rounded-xl -z-10"></div>

        {/* // Service cards */}
        {[
          { title: 'Browse Books', desc: 'Explore a wide range of books across many categories and genres.' },
          { title: 'Smart Search', desc: 'Instantly find the books you’re looking for with fast, accurate search filtering.' },
          { title: 'Categories', desc: 'Browse books by business, fiction, self-help, science, history, and more.' },
          { title: 'Add to Cart', desc: 'Easily save books to your cart and continue shopping without interruption.' },
          { title: 'Smooth Checkout', desc: 'A simple and fast checkout process for purchasing your favorite books.' },
          { title: 'Responsive Design', desc: 'Enjoy a perfect experience on mobile, tablet, or desktop.' },
        ].map((service, index) => (
          <div
            key={index}
            className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition duration-300"
          >
            <h3 className="text-2xl font-bold mb-3 text-gray-800">{service.title}</h3>
            <p className="text-gray-600">{service.desc}</p>
          </div>
        ))}
      </section>

      {/* // Delivery & payment section */}
      <section className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-10 text-gray-800">Delivery & Payment</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">

          {/* // Delivery section */}
          <div className="p-8 bg-blue-50 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition duration-300">
            <h3 className="text-2xl font-bold mb-4 text-gray-800">Delivery in Lebanon</h3>
            <p className="text-gray-600 leading-relaxed">
              We provide fast and reliable delivery across all regions of Lebanon.
              Your books will reach you safely and on time.
            </p>

            {/* // Lebanese flag */}
            <div className="mt-6 flex justify-center">
              <img
                src="src/assets/images/lebanese-flag.png"
                alt="Lebanese Flag"
                className="h-14 w-auto rounded shadow"
              />
            </div>

            {/* // Delivery company logos */}
            <div className="mt-4 flex justify-center gap-6 flex-wrap">
              <img src="src/assets/images/smsa-logo.png" alt="SMSA Logo" className="h-12 w-auto" />
              <img src="src/assets/images/octupus-logo.png" alt="Octupus Logo" className="h-12 w-auto" />
              <img src="src/assets/images/aramex-logo.png" alt="Aramex Logo" className="h-12 w-auto" />
            </div>
          </div>

          {/* // Payment section */}
          <div className="p-8 bg-blue-50 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition duration-300">
            <h3 className="text-2xl font-bold mb-4 text-gray-800">Cash on Delivery</h3>
            <p className="text-gray-600 leading-relaxed">
              Pay conveniently when your books are delivered. No online payment required,
              ensuring a secure and flexible shopping experience.
            </p>

            {/* // Cash icon */}
            <div className="mt-6 flex justify-center">
              <img
                src="src/assets/images/cash-icon.png"
                alt="Cash on Delivery"
                className="h-25 w-auto"
              />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
