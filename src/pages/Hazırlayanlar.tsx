import React from "react";
import {
  GraduationCap,
  School,
  BookOpen,
  Code,
  Users,
  Wrench,
  Database,
  Monitor,
} from "lucide-react";
import resim from "../components/image/resim.jpg";

const Hazırlayanlar: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            {/* Header with Photo */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white text-center">
              <div className="mb-6">
                {/* Photo placeholder - replace with actual photo */}
                <div className="w-32 h-32 mx-auto mt-8  flex items-center justify-center">
                  <div className="text-white/60 text-center ">
                    <Users className="h-12 w-12 mx-auto mb-2" />
                    <img
                      src={resim}
                      alt="Yusuf Tetik"
                      width="540"
                      height="540"
                      className="rounded-full mb-14 "
                    />
                  </div>
                </div>
              </div>
              <h1 className="text-3xl font-bold mb-2">Hakkımda</h1>
              <p className="text-blue-100">Proje Geliştirici ve Öğrenci</p>
            </div>

            {/* Personal Information */}
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <div className="flex items-center mb-4">
                    <Users className="h-6 w-6 text-blue-600 mr-3" />
                    <h2 className="text-xl font-semibold text-gray-800">
                      Kişisel Bilgiler
                    </h2>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600 font-medium">Ad:</span>
                      <span className="text-gray-800">Yusuf</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 font-medium">Soyad:</span>
                      <span className="text-gray-800">Tetik</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 font-medium">
                        Öğrenci No:
                      </span>
                      <span className="text-gray-800">2023730074</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg">
                  <div className="flex items-center mb-4">
                    <School className="h-6 w-6 text-blue-600 mr-3" />
                    <h2 className="text-xl font-semibold text-gray-800">
                      Eğitim Bilgileri
                    </h2>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <span className="text-gray-600 font-medium block">
                        Okul:
                      </span>
                      <span className="text-gray-800">
                        Dokuz Eylül Üniversitesi
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600 font-medium block">
                        Bölüm:
                      </span>
                      <span className="text-gray-800">
                        Bilgisayar Programcılığı İÖ
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Course Information */}
              <div className="bg-blue-50 p-6 rounded-lg mb-8">
                <div className="flex items-center mb-4">
                  <BookOpen className="h-6 w-6 text-blue-600 mr-3" />
                  <h2 className="text-xl font-semibold text-gray-800">
                    Ders Bilgileri
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <span className="text-blue-700 font-medium block">
                      Ders:
                    </span>
                    <span className="text-blue-800">
                      Sistem Analizi ve Tasarımı
                    </span>
                  </div>
                  <div>
                    <span className="text-blue-700 font-medium block">
                      Ders Danışmanı:
                    </span>
                    <span className="text-blue-800">Özer Kestane</span>
                  </div>
                </div>
              </div>

              {/* Project Information */}
              <div className="bg-green-50 p-6 rounded-lg mb-8">
                <div className="flex items-center mb-4">
                  <Code className="h-6 w-6 text-green-600 mr-3" />
                  <h2 className="text-xl font-semibold text-gray-800">
                    Proje Bilgileri
                  </h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <span className="text-green-700 font-medium block">
                      Proje Konusu:
                    </span>
                    <span className="text-green-800 text-lg">Fitness App</span>
                  </div>
                  <div>
                    <span className="text-green-700 font-medium block">
                      Projede Emeği Geçenler:
                    </span>
                    <span className="text-green-800">Sadece Yusuf Tetik</span>
                  </div>
                  <div>
                    <span className="text-green-700 font-medium block">
                      Proje Açıklaması:
                    </span>
                    <p className="text-green-800 mt-2">
                      Bu fitness uygulaması, kullanıcıların kişisel fitness
                      hedeflerine ulaşmalarına yardımcı olmak için
                      geliştirilmiştir. Uygulama, BMI hesaplama,
                      kişiselleştirilmiş antrenman programları, beslenme rehberi
                      ve ilerleme takibi gibi özellikler sunmaktadır.
                    </p>
                  </div>
                </div>
              </div>

              {/* Technologies Used */}
              <div className="bg-purple-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <Wrench className="h-6 w-6 text-purple-600 mr-3" />
                  <h2 className="text-xl font-semibold text-gray-800">
                    Kullanılan Teknolojiler
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white p-4 rounded-lg border border-purple-200">
                    <div className="flex items-center mb-2">
                      <Monitor className="h-5 w-5 text-purple-600 mr-2" />
                      <span className="font-medium text-purple-800">
                        Ön Yüz
                      </span>
                    </div>
                    <p className="text-purple-700">React Vite</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-purple-200">
                    <div className="flex items-center mb-2">
                      <Code className="h-5 w-5 text-purple-600 mr-2" />
                      <span className="font-medium text-purple-800">
                        Backend
                      </span>
                    </div>
                    <p className="text-purple-700">Node.js</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-purple-200">
                    <div className="flex items-center mb-2">
                      <Database className="h-5 w-5 text-purple-600 mr-2" />
                      <span className="font-medium text-purple-800">
                        Veritabanı
                      </span>
                    </div>
                    <p className="text-purple-700">Supabase (PostgreSQL)</p>
                  </div>
                </div>
              </div>

              {/* Additional Features */}
              <div className="mt-8 bg-gray-100 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  Proje Özellikleri
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">
                      Kullanıcı Kimlik Doğrulama
                    </span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">BMI Hesaplama</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">
                      Kişiselleştirilmiş Antrenmanlar
                    </span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">Beslenme Rehberi</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">İlerleme Takibi</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">Responsive Tasarım</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hazırlayanlar;
