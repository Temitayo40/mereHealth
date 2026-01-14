import { Facebook, Instagram, Mail, Phone, MapPin } from "lucide-react";

export default function FooterSection() {
  return (
    <footer className="bg-indigo-900 text-gray-300 py-16">
      <div className="max-w-6xl mx-auto px-4 grid gap-12 md:grid-cols-4">
        {/* Logo & Intro */}
        <div>
          <h3 className="text-2xl font-semibold text-white">
            Hertsmere Valley Care
          </h3>
          <p className="mt-4 text-gray-400 leading-relaxed">
            Compassionate, reliable, and person-centered care for individuals
            and families.
          </p>

          {/* Social icons */}
          <div className="flex gap-4 mt-6">
            <a
              href="#"
              className="p-2 rounded-full bg-gray-800 hover:bg-indigo-600 transition"
            >
              <Facebook size={20} className="text-white" />
            </a>
            <a
              href="#"
              className="p-2 rounded-full bg-gray-800 hover:bg-pink-600 transition"
            >
              <Instagram size={20} className="text-white" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-3">
            <li>
              <a href="#about" className="hover:text-white transition">
                About Us
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-white transition">
                Our Services
              </a>
            </li>
            <li>
              <a href="#why-us" className="hover:text-white transition">
                Why Choose Us
              </a>
            </li>
            <li>
              <a href="#testimonials" className="hover:text-white transition">
                Testimonials
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-white transition">
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">
            Care Services
          </h4>
          <ul className="space-y-3">
            <li>
              <a href="#" className="hover:text-white transition">
                Personal Care
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Home Help
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Medication Support
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Companionship
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Live-in Care
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">
            Get In Touch
          </h4>

          <div className="space-y-4 text-gray-400">
            <p className="flex items-start gap-3">
              <MapPin size={18} className="text-indigo-400 mt-1" />
              12 High Street, Hertsmere, UK
            </p>

            <p className="flex items-center gap-3">
              <Phone size={18} className="text-indigo-400" />
              +44 123 456 7890
            </p>

            {/* <p className="flex items-center gap-3">
              <Mail size={18} className="text-indigo-400" />
              contact@hertsmerevalleycare.co.uk
            </p> */}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 mt-14 pt-8 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Hertsmere Valley Care Services — All Rights
        Reserved.
      </div>
    </footer>
  );
}
