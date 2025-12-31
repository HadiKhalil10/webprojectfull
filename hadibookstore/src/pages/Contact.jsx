// Contact page
export default function Contact() {
  return (
    <div className="min-h-screen bg-white text-gray-800 px-6 py-12">

      {/* // Header section */}
      <section className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
        <p className="text-lg text-gray-600">
          Have questions or need assistance? We're here to help.
          Reach out to us anytime!
        </p>
      </section>

      {/* // Contact form & info grid */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">

        {/* // Contact form */}
        <form className="bg-gray-50 p-8 rounded-xl shadow space-y-6">
          <div>
            <label className="block mb-2 font-semibold">Full Name</label>
            <input
              type="text"
              placeholder="Your name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring focus:ring-blue-300"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">Email Address</label>
            <input
              type="email"
              placeholder="your email address"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring focus:ring-blue-300"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">Message</label>
            <textarea
              rows="5"
              placeholder="Write your message..."
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring focus:ring-blue-300"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold"
          >
            Send Message
          </button>2
        </form>

        {/* // Contact info */}
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-semibold mb-2">Get in Touch</h2>
            <p className="text-gray-600">
              You can also reach us through our contact details below.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg">Address</h3>
            <p className="text-gray-600">Bookstyle, Online Bookstore</p>
          </div>

          <div>
            <h3 className="font-bold text-lg">Email</h3>
            <p className="text-gray-600">support@bookstyle.com</p>
          </div>

          <div>
            <h3 className="font-bold text-lg">Phone</h3>
            <p className="text-gray-600">+961 6309 2839</p>
          </div>

          <div>
            <h3 className="font-bold text-lg">Working Hours</h3>
            <p className="text-gray-600">Mon – Sat: 9 AM – 7 PM</p>
          </div>
        </div>

      </div>

      {/* // Map section */}
      <section className="max-w-5xl mx-auto mt-16 rounded-xl overflow-hidden shadow-lg">
        <h1 className="text-2xl font-semibold mb-2">
          You can Find Us Here!
        </h1>

        <iframe
          title="LIU Beirut Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3381.015354195154!2d35.488622615056414!3d33.901793080660024!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151f1b01f6e7b9e1%3A0x4e1f1d8e1dcb1f9a!2sLebanese%20International%20University%20-%20Beirut!5e0!3m2!1sen!2slb!4v1701286234567!5m2!1sen!2slb"
          width="100%"
          height="400"
          className="border-0 w-full"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </div>
  );
}
