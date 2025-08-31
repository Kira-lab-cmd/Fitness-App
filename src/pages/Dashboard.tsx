import React, { useContext, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Line, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import {
  Dumbbell,
  Salad,
  TrendingUp,
  Target,
  ArrowUpRight,
  CalendarDays,
  Clock,
} from "lucide-react";
import AuthContext from "../context/AuthContext";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard: React.FC = () => {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const weightData = {
    labels: [
      "1. Hafta",
      "2. Hafta",
      "3. Hafta",
      "4. Hafta",
      "5. Hafta",
      "6. Hafta",
    ],
    datasets: [
      {
        label: "Kilo (kg)",
        data: [80, 79.2, 78.5, 77.8, 77.1, 76.5],
        borderColor: "rgb(59, 130, 246)",
        backgroundColor: "rgba(59, 130, 246, 0.5)",
        tension: 0.3,
      },
    ],
  };

  const workoutData = {
    labels: ["Pzt", "Salı", "Çrş", "Prş", "Cuma", "Cts", "Pzr"],
    datasets: [
      {
        label: "Egzersiz Süresi (dakika)",
        data: [45, 0, 60, 30, 45, 75, 0],
        backgroundColor: "rgba(16, 185, 129, 0.7)",
        borderRadius: 6,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: false,
      },
    },
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  const getBmiStatus = () => {
    if (!user?.bmi) return { text: "Not calculated", color: "text-gray-500" };

    if (user.bmi < 18.5) {
      return { text: "Underweight", color: "text-blue-600" };
    } else if (user.bmi >= 18.5 && user.bmi < 25) {
      return { text: "Normal", color: "text-green-600" };
    } else if (user.bmi >= 25 && user.bmi < 30) {
      return { text: "Overweight", color: "text-yellow-600" };
    } else {
      return { text: "Obese", color: "text-red-600" };
    }
  };

  const bmiStatus = getBmiStatus();

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Antrenman Takip Paneli
            </h1>
            <p className="text-gray-600">
              Çok Yakında Veritabanı Entegre Edilecektir, Veriler Sahtedir!!
            </p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <Link
              to="/workouts"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors inline-flex items-center"
            >
              <Dumbbell className="mr-2 h-5 w-5" />
              Antrenmana Başla
            </Link>
            <Link
              to="/nutrition"
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition-colors inline-flex items-center"
            >
              <Salad className="mr-2 h-5 w-5" />
              Tarifleri Bul
            </Link>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-lg shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-gray-500 text-sm font-medium">Güncel Kilo</h3>
              <div className="p-2 bg-blue-100 rounded-md">
                <TrendingUp className="h-5 w-5 text-blue-600" />
              </div>
            </div>
            <div className="flex items-baseline">
              <span className="text-2xl font-bold text-gray-800">
                {user?.weight || "–"} kg
              </span>
              <span className="ml-2 text-sm text-green-600">-3.5 kg</span>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              6 hafta önce, başladığından bu zamana kadar
            </p>
          </div>

          <div className="bg-white p-5 rounded-lg shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-gray-500 text-sm font-medium">BMI</h3>
              <div className="p-2 bg-blue-100 rounded-md">
                <Target className="h-5 w-5 text-blue-600" />
              </div>
            </div>
            <div className="flex items-baseline">
              <span className="text-2xl font-bold text-gray-800">
                {user?.bmi || "–"}
              </span>
              <span className={`ml-2 text-sm ${bmiStatus.color}`}>
                {bmiStatus.text}
              </span>
            </div>
            <div className="flex mt-2">
              <Link
                to="/calculator"
                className="text-xs text-blue-600 hover:text-blue-800 inline-flex items-center"
              >
                Yeniden hesapla <ArrowUpRight className="ml-1 h-3 w-3" />
              </Link>
            </div>
          </div>

          <div className="bg-white p-5 rounded-lg shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-gray-500 text-sm font-medium">
                Tamamlanan Egzersizler
              </h3>
              <div className="p-2 bg-blue-100 rounded-md">
                <Dumbbell className="h-5 w-5 text-blue-600" />
              </div>
            </div>
            <div className="flex items-baseline">
              <span className="text-2xl font-bold text-gray-800">18</span>
              <span className="ml-2 text-sm text-green-600">+3</span>
            </div>
            <p className="text-xs text-gray-500 mt-2">Son 30 Gün</p>
          </div>

          <div className="bg-white p-5 rounded-lg shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-gray-500 text-sm font-medium">
                Yakılan Kalori
              </h3>
              <div className="p-2 bg-blue-100 rounded-md">
                <TrendingUp className="h-5 w-5 text-blue-600" />
              </div>
            </div>
            <div className="flex items-baseline">
              <span className="text-2xl font-bold text-gray-800">4,320</span>
              <span className="ml-2 text-sm text-green-600">+520</span>
            </div>
            <p className="text-xs text-gray-500 mt-2">Son 7 Gün</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-semibold text-gray-800 mb-4">
              Ağırlık Gelişimi
            </h3>
            <div className="h-64">
              <Line data={weightData} options={chartOptions} />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-semibold text-gray-800 mb-4">
              Egzersiz Aktivitesi
            </h3>
            <div className="h-64">
              <Bar data={workoutData} options={chartOptions} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-semibold text-gray-800 mb-4">
              Son Etkinlikler
            </h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="bg-green-100 p-2 rounded-md mr-4">
                  <Dumbbell className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-800">Üst Vücut Gücü</h4>
                  <div className="flex text-sm text-gray-500 mt-1 items-center">
                    <CalendarDays className="h-4 w-4 mr-1" />
                    <span>Bugün</span>
                    <span className="mx-2">•</span>
                    <Clock className="h-4 w-4 mr-1" />
                    <span>45 dk</span>
                  </div>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-blue-100 p-2 rounded-md mr-4">
                  <Salad className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-800">
                    Yüksek Proteinli Öğle Yemeği Tarifi Eklendi
                  </h4>
                  <div className="flex text-sm text-gray-500 mt-1 items-center">
                    <CalendarDays className="h-4 w-4 mr-1" />
                    <span>Dün</span>
                  </div>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-purple-100 p-2 rounded-md mr-4">
                  <Target className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-800">
                    Ağırlık 76,5 kg olarak güncellendi.
                  </h4>
                  <div className="flex text-sm text-gray-500 mt-1 items-center">
                    <CalendarDays className="h-4 w-4 mr-1" />
                    <span>3 gün önce</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="font-semibold text-gray-800 mb-4">Öneriler</h3>
            <div className="space-y-5">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-800 mb-2">
                  Kişiselleştirilmiş İçgörü
                </h4>
                <p className="text-sm text-blue-700 mb-3">
                  Son zamanlardaki aktivitenize göre, kas kazanımı hedeflerinizi
                  desteklemek için günlük protein alımınızı 10-15 g artırmayı
                  deneyin.
                </p>
                <Link
                  to="/nutrition"
                  className="text-xs text-blue-700 font-medium hover:text-blue-900 inline-flex items-center"
                >
                  Yüksek proteinli tarifleri görüntüleyin{" "}
                  <ArrowUpRight className="ml-1 h-3 w-3" />
                </Link>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-800 mb-2">
                  Egzersiz Önerisi
                </h4>
                <p className="text-sm text-blue-700 mb-3">
                  Üst vücut egzersizlerinde tutarlı davrandınız. Dengeli bir
                  gelişim için rutininize daha fazla bacak günü eklemeyi
                  düşünün.
                </p>
                <Link
                  to="/workouts"
                  className="text-xs text-blue-700 font-medium hover:text-blue-900 inline-flex items-center"
                >
                  Bacak egzersizlerini görün{" "}
                  <ArrowUpRight className="ml-1 h-3 w-3" />
                </Link>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-medium text-green-800 mb-2">
                  İlerleme Kilometre Taşı!
                </h4>
                <p className="text-sm text-green-700">
                  Tebrikler! 4 hafta boyunca haftada 3 antrenman yaptınız.
                  Harika bir iş çıkardınız, devam edin!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
