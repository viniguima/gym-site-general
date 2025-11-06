import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-300 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-xl text-gray-900 mb-4">
              <span className="text-red-600">Iron</span> Fist
            </h3>
            <p className="text-gray-600 text-sm">
              Transforme seu corpo e sua mente através do poder da arte marcial. Junte-se a nossa comunidade hoje.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gray-900 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-600 hover:text-red-600 text-sm transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#classes" className="text-gray-600 hover:text-red-600 text-sm transition-colors">
                  Aulas
                </a>
              </li>
              <li>
                <a href="#plans" className="text-gray-600 hover:text-red-600 text-sm transition-colors">
                 Planos
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-gray-600 hover:text-red-600 text-sm transition-colors">
                  Galeria
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-gray-900 mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-gray-600 text-sm">
                <MapPin size={16} className="text-red-600 flex-shrink-0 mt-0.5" />
                <span>Rua xptc, 987 - CEP: 9876-000</span>
              </li>
              <li className="flex items-center gap-2 text-gray-600 text-sm">
                <Phone size={16} className="text-red-600 flex-shrink-0" />
                <span>(41)99832-0989</span>
              </li>
              <li className="flex items-center gap-2 text-gray-600 text-sm">
                <Mail size={16} className="text-red-600 flex-shrink-0" />
                <span>info@youemail.com</span>
              </li>
            </ul>
          </div>

          {/* Hours & Social */}
          <div>
            <h4 className="text-gray-900 mb-4">Hours</h4>
            <p className="text-gray-600 text-sm mb-4">
              Mon - Fri: 6:00 - 21:00<br />
              Sat: 9:00 - 18:00<br />
              Sun: 10:00 - 16:00
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-gray-600 hover:text-red-600 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-red-600 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-red-600 transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-red-600 transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-300 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © 2025 Iron Fist Martial Arts. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
