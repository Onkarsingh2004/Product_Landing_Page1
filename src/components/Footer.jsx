export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-gray-700">
          
          {/* Column 1 */}
          <div>
            <h2 className="text-xl font-semibold mb-3">MyStore</h2>
            <p className="text-sm text-gray-600">
              The best products curated just for you. Discover the latest trends
              and shop confidently with us.
            </p>
          </div>

          {/* Column 2 */}
          <div>
            <h2 className="text-lg font-semibold mb-3">Quick Links</h2>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-black">Home</a></li>
              <li><a href="#" className="hover:text-black">Shop</a></li>
              <li><a href="#" className="hover:text-black">About</a></li>
              <li><a href="#" className="hover:text-black">Contact</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h2 className="text-lg font-semibold mb-3">Contact Us</h2>
            <ul className="space-y-2 text-sm">
              <li>Email: support@mystore.com</li>
              <li>Phone: +91 98765 43210</li>
              <li>Address: Noida, India</li>
            </ul>
          </div>
        </div>

        {/* Bottom line */}
        <div className="border-t mt-8 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} MyStore — All rights reserved.
        </div>
      </div>
    </footer>
  );
}
