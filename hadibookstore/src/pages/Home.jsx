import React from 'react'
import heroBG from "../assets/images/hero-bg.jpg";
import gatsbyImg from "../assets/images/TheGreatGatsby.png";
import atomicImg from "../assets/images/AtomicHabits.png";
import n1984Img from "../assets/images/1984.png";

const Home = () => {
  return (
    <div className="w-full">

      {/* // Hero section */}
      <section className="relative h-screen w-full flex items-center justify-center px-6 md:px-10">

        {/* // Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url(${heroBG})` }}
        ></div>

        {/* // Dark overlay */}
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm z-5"></div>

        {/* // Hero content */}
        <div className="relative z-10 max-w-3xl mx-auto text-center text-white flex flex-col items-center">

          {/* // Main title */}
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Discover Your Next Favorite Book
          </h1>

          {/* // Subtitle */}
          <p className="text-lg md:text-xl max-w-xl mx-auto mb-12 text-gray-200">
            Explore thousands of stories, ideas, and worlds — a modern digital
            bookstore crafted for readers like you.
          </p>

          {/* // Explore button */}
          <a
            href="/shop"
            className="inline-block bg-blue-300 text-white px-5 py-2 rounded-xl text-xl font-medium shadow-lg hover:bg-blue-400 transition"
          >
            {/* Explore Books */}
          </a>

        </div>
      </section>


      {/* // Featured books */}
      <section className="w-full py-20 px-6 md:px-10">
        <div className="max-w-6xl mx-auto">

          {/* // Section title */}
          <h2 className="text-3xl font-bold mb-12 text-gray-800">
            Featured Books
          </h2>

          {/* // Books grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-10">

            {/* // Book 1 */}
            <div className="p-5 rounded-lg border bg-white shadow-sm hover:shadow-md transition">
              <img
                src={gatsbyImg}
                alt="The Great Gatsby"
                className="h-64 w-full object-cover mb-4 rounded"
              />
              <h3 className="text-lg font-semibold mb-1">The Great Gatsby</h3>
              <p className="text-gray-500 mb-2">F. Scott Fitzgerald</p>
              <p className="text-blue-600 font-bold text-lg">$12.99</p>
            </div>

            {/* // Book 2 */}
            <div className="p-5 rounded-lg border bg-white shadow-sm hover:shadow-md transition">
              <img
                src={atomicImg}
                alt="Atomic Habits"
                className="h-64 w-full object-cover mb-4 rounded"
              />
              <h3 className="text-lg font-semibold mb-1">Atomic Habits</h3>
              <p className="text-gray-500 mb-2">James Clear</p>
              <p className="text-blue-600 font-bold text-lg">$19.99</p>
            </div>

            {/* // Book 3 */}
            <div className="p-5 rounded-lg border bg-white shadow-sm hover:shadow-md transition">
              <img
                src={n1984Img}
                alt="1984"
                className="h-64 w-full object-cover mb-4 rounded"
              />
              <h3 className="text-lg font-semibold mb-1">1984</h3>
              <p className="text-gray-500 mb-2">George Orwell</p>
              <p className="text-blue-600 font-bold text-lg">$10.99</p>
            </div>
          </div>

          {/* // View all link */}
          <div className="text-center mt-12">
            <a
              href="/shop"
              className="text-blue-600 font-semibold hover:underline text-lg"
            >
              {/* View All Books → */}
            </a>
          </div>
        </div>
      </section>


      {/* // Why choose us */}
      <section className="bg-gradient-to-r from-blue-50 via-white to-blue-50 py-24 px-6 md:px-10">
        <div className="max-w-6xl mx-auto text-center">

          {/* // Section title */}
          <h2 className="text-4xl font-extrabold mb-16 text-gray-800">
            Why Choose Our Bookstore?
          </h2>

          {/* // Feature cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

            {/* // Feature card 1 */}
            <div className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition duration-300">
              <div className="text-blue-600 mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-12 w-12 mx-auto"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c.667 0 1.333 0 2 .333C16.667 9 18 10.667 18 12s-1.333 3-4 3c-1.333 0-2.667-1-4-2s-2-2-2-3 1-2 2-2c.667 0 1.333 0 2 .333z"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-2xl mb-3 text-gray-800">Fast Browsing</h3>
              <p className="text-gray-600">
                Smooth navigation with instant search and filters.
              </p>
            </div>

            {/* // Feature card 2 */}
            <div className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition duration-300">
              <div className="text-blue-600 mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-12 w-12 mx-auto"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 14l9-5-9-5-9 5 9 5z"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-2xl mb-3 text-gray-800">Amazing Selection</h3>
              <p className="text-gray-600">
                Fiction, classics, business, and many more genres.
              </p>
            </div>

            {/* // Feature card 3 */}
            <div className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition duration-300">
              <div className="text-blue-600 mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-12 w-12 mx-auto"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-2xl mb-3 text-gray-800">Simple Cart System</h3>
              <p className="text-gray-600">
                Add books, review your cart, and checkout easily.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}

export default Home
