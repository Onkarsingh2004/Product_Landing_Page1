export default function MobileMenu({ onClose }) {
  return (
    <div className="absolute top-16 left-0 w-full bg-white flex flex-col items-center p-4 border-t shadow-md md:hidden animate-slideDown z-40">
      <a
        href="#"
        className="py-2 w-full text-center border-b hover:bg-gray-100 transition"
        onClick={onClose}
      >
        Home
      </a>
      <a
        href="#"
        className="py-2 w-full text-center border-b hover:bg-gray-100 transition"
        onClick={onClose}
      >
        Shop
      </a>
      <a
        href="#"
        className="py-2 w-full text-center hover:bg-gray-100 transition"
        onClick={onClose}
      >
        Contact
      </a>
    </div>
  );
}
