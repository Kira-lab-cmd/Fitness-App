import React from "react";
import { Link } from "react-router-dom";
import { Home } from "lucide-react";

const NotFound: React.FC = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center">
        <h2 className="mt-6 text-4xl font-extrabold text-gray-900">404</h2>
        <p className="mt-2 text-2xl font-medium text-gray-600">
          Sayfa bulunamadı
        </p>
        <p className="mt-2 text-sm text-gray-500">
          Aradığınız sayfa mevcut değil veya taşınmıştır.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
          >
            <Home className="h-5 w-5 mr-2" />
            Geri Dön
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
