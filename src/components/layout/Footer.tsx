import React from "react";
import { Link } from "react-router-dom";
import { Dumbbell, Instagram, Twitter, Facebook, Mail } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white pt-12 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Dumbbell className="h-8 w-8 text-blue-400" />
              <h3 className="text-xl font-bold">Fit Yaşam</h3>
            </div>
            <p className="text-gray-300 mb-4">
              Kişiselleştirilmiş antrenmanlar, beslenme planları ve ilerleme
              takibi için en iyi fitness arkadaşınız.
            </p>
            {/*<div className="flex space-x-4"> İlerleyen günlerde sosyal medya eklemek için buraya linkleri ekle
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram />
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter />
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook />
              </a>
            </div>*/}
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">
              Özellikler
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/workouts"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Egzersiz Planları
                </Link>
              </li>
              <li>
                <Link
                  to="/nutrition"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Beslenme Rehberi
                </Link>
              </li>
              <li>
                <Link
                  to="/calculator"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  BMI Hesaplayıcı
                </Link>
              </li>
              <li>
                <Link
                  to="/dashboard"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  İlerleme Takibi
                </Link>
              </li>
              <li>
                <Link
                  to="/progress"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  aaaa
                </Link>
              </li>
            </ul>
          </div>

          {/*<div>
            <h4 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">
              Resources
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Fitness Tips
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Support
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">
              Contact Us
            </h4>
            <div className="flex items-start space-x-3 mb-4">
              <Mail className="w-5 h-5 mt-0.5 text-gray-300" />
              <a
                href="mailto:contact@fitlife.com"
                className="text-gray-300 hover:text-white transition-colors"
              >
                contact@fitlife.com
              </a>
            </div>
            <div>
              <h5 className="text-sm font-medium mb-2">
                Stay updated with our newsletter
              </h5>
              <form className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="px-3 py-2 bg-gray-700 text-white rounded-l-md focus:outline-none focus:ring-1 focus:ring-blue-500 w-full"
                />
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-r-md transition-colors"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>*/}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
