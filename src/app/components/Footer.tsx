import { Link } from "react-router";
import { Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#E6E6FA] via-[#FFE4CC] to-[#B0E0E6] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              N & A ART OF DESIGN
            </h3>
            <p className="text-gray-700 mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Where Art Meets Fashion. Creating modern ethnic wear with pastel elegance and handcrafted detailing.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-700 hover:text-[#D8BFD8] transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-gray-700 hover:text-[#D8BFD8] transition-colors">
                <Facebook size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>Quick Links</h4>
            <ul className="space-y-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
              <li><Link to="/about" className="text-gray-700 hover:text-[#D8BFD8] transition-colors">About Us</Link></li>
              <li><Link to="/collection" className="text-gray-700 hover:text-[#D8BFD8] transition-colors">Collection</Link></li>
              <li><Link to="/services" className="text-gray-700 hover:text-[#D8BFD8] transition-colors">Services</Link></li>
              <li><Link to="/gallery" className="text-gray-700 hover:text-[#D8BFD8] transition-colors">Gallery</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>Contact</h4>
            <ul className="space-y-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
              <li className="flex items-center text-gray-700">
                <Phone size={16} className="mr-2" />
                <span>+91 XXXXX XXXXX</span>
              </li>
              <li className="flex items-center text-gray-700">
                <Mail size={16} className="mr-2" />
                <span>info@naartofdesign.com</span>
              </li>
              <li className="flex items-start text-gray-700">
                <MapPin size={16} className="mr-2 mt-1" />
                <span>Your Location, City, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-300 mt-8 pt-8 text-center text-gray-700" style={{ fontFamily: 'Poppins, sans-serif' }}>
          <p>&copy; 2026 N & A ART OF DESIGN. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
