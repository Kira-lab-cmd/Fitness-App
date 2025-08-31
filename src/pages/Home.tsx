import React from "react";
import { Link } from "react-router-dom";
import { Dumbbell, Salad, BarChart3, Calculator } from "lucide-react";

const Home: React.FC = () => {
  return (
    <div>
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
              Vücudunuzu Değiştirin, Hayatınızı Değiştirin
            </h1>
            <p className="text-xl mb-8">
              Kişiselleştirilmiş egzersiz planları, beslenme rehberliği ve
              ilerleme takibi — hepsi tek bir uygulamada.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                to="/register"
                className="bg-white text-blue-700 hover:bg-gray-100 px-6 py-3 rounded-md font-semibold text-center transition-colors"
              >
                Ücretsiz Başlayın
              </Link>
              <Link
                to="/calculator"
                className="bg-transparent border-2 border-white hover:bg-white hover:text-blue-700 px-6 py-3 rounded-md font-semibold text-center transition-colors"
              >
                BMI Hesaplayıcıyı Deneyin
              </Link>
            </div>
          </div>
          <div className="md:w-1/2">
            <img
              src="https://images.pexels.com/photos/2294361/pexels-photo-2294361.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              alt="Fitness training"
              className="rounded-lg shadow-xl"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Fitness Hedeflerinize Ulaşın
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg shadow-md transition-transform hover:scale-105">
              <div className="bg-blue-100 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                <Calculator className="h-7 w-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">BMI Analiz</h3>
              <p className="text-gray-600">
                Vücut Kitle İndeksinizi hesaplayın ve sonuçlarınıza göre
                kişiselleştirilmiş öneriler alın.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg shadow-md transition-transform hover:scale-105">
              <div className="bg-blue-100 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                <Dumbbell className="h-7 w-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Egzersiz Planı</h3>
              <p className="text-gray-600">
                Fitness seviyenize ve hedeflerinize göre hazırlanmış 100'den
                fazla egzersiz planına erişin
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg shadow-md transition-transform hover:scale-105">
              <div className="bg-blue-100 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                <Salad className="h-7 w-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Diyet Rehberi</h3>
              <p className="text-gray-600">
                Egzersiz rutininizi desteklemek için fitness hedeflerine göre
                kategorize edilmiş sağlıklı tarifleri keşfedin.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg shadow-md transition-transform hover:scale-105">
              <div className="bg-blue-100 p-3 rounded-full w-14 h-14 flex items-center justify-center mb-4">
                <BarChart3 className="h-7 w-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">İlerleme Takibi</h3>
              <p className="text-gray-600">
                Görsel grafiklerle fitness yolculuğunuzu takip edin ve yapay
                zeka destekli öneriler alın.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Fitness yolculuğuna başlamaya hazır mısınız?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Fit Yaşam ile vücutlarını ve hayatlarını değiştiren binlerce
            kullanıcıya katılın.
          </p>
          <Link
            to="/register"
            className="bg-white text-blue-700 hover:bg-gray-100 px-8 py-4 rounded-md font-semibold text-lg inline-block transition-colors"
          >
            Şimdi Kaydolun — Ücretsizdir
          </Link>
          <p className="text-xl mb-8 mt-8 max-w-2xl mx-auto">
            Ücretli özelliklerimizle, kişiselleştirilmiş antrenmanlar ve diyet
            rehberliği çok yakında...
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
