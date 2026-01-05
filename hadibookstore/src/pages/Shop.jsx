// Imports
import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";

// Shop page
export default function Shop() {

  // Search query state
  const [query, setQuery] = useState("");

  //books from backend
const [books, setBooks] = useState([]);
const [loading, setLoading] = useState(true);

const API_URL = import.meta.env.VITE_API_URL;


  // Cart context
  useEffect(() => {
    fetch(`${API_URL}/books`)
      .then((res) => res.json())
      .then((data) => {
        setBooks(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching books:", error);
        setLoading(false);
      });
  }, []);
  const { addToCart } = useCart();

  // Filter books based on search
  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white text-gray-800 px-6 py-12">

      {/*  Header */}
      <h1 className="text-4xl font-bold text-center mb-8">Our Books</h1>

      {/*  Search bar */}
      <div className="max-w-xl mx-auto mb-12">
        <input
          type="text"
          placeholder="Search for a book..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring focus:ring-blue-300"
        />
      </div>

      {/*  Books grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredBooks.map((book) => (
          <div key={book.id} className="bg-gray-50 p-4 rounded-xl shadow">

             {/* Book image */}
            <img
              src={book.image_url}
              alt={book.title}
              className="w-full h-56 object-cover rounded-lg"
            />

            {/*  Book title */}
            <h3 className="text-xl font-semibold mt-4">{book.title}</h3>

            {/*  Book author */}
            <p className="text-gray-500">{book.author}</p>

            {/*  Book price */}
            <p className="mt-2 font-bold">${book.price}</p>

            {/* Add to cart button */}
            <button
              onClick={() => addToCart(book)}
              className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold"
            >
            Add to Cart
            </button>

          </div>
        ))}
      </div>

      {/* No results found message */}
      {filteredBooks.length === 0 && (
        <p className="text-center text-gray-500 mt-10">No books found.</p>
      )}

    </div>
  );
}
