// About page
export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-blue-50 to-white text-gray-800 px-6 py-16">
      
      {/* // Hero section */}
      <section className="text-center max-w-3xl mx-auto mb-20">
        <h1 className="text-5xl font-extrabold mb-6 text-gray-800">
          About Our Bookstore
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          At Bookstyle, we believe books shape minds, spark imagination,
          and empower people to grow. We built this online bookstore so
          you can explore great books easily and quickly.
        </p>
      </section>

      {/* // Mission section */}
      <section className="max-w-4xl mx-auto mb-20 text-center">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Our Mission</h2>
        <p className="text-gray-600 text-lg leading-relaxed">
          Our mission is to provide readers with a curated selection of high-quality books
          across every genre. Whether you're into self-help, business, novels, or textbooks,
          we aim to make your book-buying experience smooth, enjoyable, and inspiring.
        </p>
      </section>

      {/* // Features section */}
      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* // Feature card 1 */}
        <div className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition duration-300 text-center">
          <div className="text-blue-600 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c.667 0 1.333 0 2 .333C16.667 9 18 10.667 18 12s-1.333 3-4 3c-1.333 0-2.667-1-4-2s-2-2-2-3 1-2 2-2c.667 0 1.333 0 2 .333z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold mb-3">Wide Collection</h3>
          <p className="text-gray-600">
            Thousands of carefully selected titles available across all categories.
          </p>
        </div>

        {/* // Feature card 2 */}
        <div className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition duration-300 text-center">
          <div className="text-blue-600 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h8m-8 4h8m-8-8h8M4 6h16M4 18h16" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold mb-3">Fast Search</h3>
          <p className="text-gray-600">
            Easily find the book you're looking for with our smart search system.
          </p>
        </div>

        {/* // Feature card 3 */}
        <div className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition duration-300 text-center">
          <div className="text-blue-600 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold mb-3">Easy Purchase</h3>
          <p className="text-gray-600">
            Smooth, simple, and fast checkout for all your favorite books.
          </p>
        </div>

      </section>
    </div>
  );
}
