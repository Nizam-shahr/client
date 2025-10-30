import { FaHeart } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-800 to-indigo-900 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <FaHeart className="text-red-400" />
            <span className="text-xl font-bold">Al-Hikmah Donation Portal</span>
          </div>
          <p className="text-sm text-gray-300 text-center md:text-right">
            © {new Date().getFullYear()} Al-Hikmah University. All rights reserved.
            <br className="md:hidden" />
            <span className="hidden md:inline"> • </span>
            Designed & Developed by Computer Science Department
          </p>
        </div>
      </div>
    </footer>
  );
}