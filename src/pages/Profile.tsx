import React, { useState, useContext, useEffect } from "react";
import { toast } from "react-toastify";
import {
  User,
  Mail,
  Scale,
  Ruler,
  Calculator,
  Activity,
  LogOut,
} from "lucide-react";
import AuthContext from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Profile: React.FC = () => {
  const { user, updateUserProfile, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    height: "",
    weight: "",
    fitnessGoal: "Fat Loss",
  });
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        height: user.height ? String(user.height) : "",
        weight: user.weight ? String(user.weight) : "",
        fitnessGoal: user.fitnessGoal || "General Fitness",
      });
    }
  }, [user]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    console.log("Profil düzenleniyor");
    try {
      console.log(
        formData.name,
        formData.email,
        formData.height,
        formData.weight,
        formData.fitnessGoal
      );
      await updateUserProfile({
        name: formData.name,
        height: formData.height ? Number(formData.height) : undefined,
        weight: formData.weight ? Number(formData.weight) : undefined,
        fitnessGoal: formData.fitnessGoal,
      });
      console.log(formData.name);
      toast.success("Profil başarıyla güncellendi");
      setIsEditing(false);
    } catch (error) {
      console.log("hata : ", error);
      toast.error("Profil güncellemesi başarısız oldu. Lütfen tekrar deneyin.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
    toast.success("Çıkış işlemi başarılı");
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6">
              <h1 className="text-2xl font-bold text-white">Profiliniz</h1>
              <p className="text-blue-100">
                Profil resmi güncelleme çok yakında...
              </p>
            </div>

            <div className="p-6">
              <div className="flex flex-col lg:flex-row">
                <div className="lg:w-1/3 mb-6 lg:mb-0 flex flex-col items-center">
                  <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center mb-4">
                    <User className="h-16 w-16 text-gray-500" />
                  </div>
                  {user?.bmi && (
                    <div className="bg-blue-50 p-4 rounded-lg text-center">
                      <div className="text-sm text-blue-700 font-medium mb-1">
                        BMI
                      </div>
                      <div className="text-2xl font-bold text-blue-800">
                        {user.bmi}
                      </div>
                      <div className="text-xs text-blue-600 mt-1">
                        {user.bmi < 18.5
                          ? "Zayıf"
                          : user.bmi < 25
                          ? "Normal Kilo"
                          : user.bmi < 30
                          ? "Şişman"
                          : "Obez"}
                      </div>
                    </div>
                  )}
                </div>

                <div className="lg:w-2/3 lg:pl-8">
                  {isEditing ? (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-medium text-gray-700 mb-1"
                        >
                          İsim Soyisim
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <User className="h-5 w-5 text-gray-400" />
                          </div>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="pl-10 block w-full border border-gray-300 rounded-md py-2 text-gray-900 focus:ring-blue-500 focus:border-blue-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-gray-700 mb-1"
                        >
                          Email Adres
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Mail className="h-5 w-5 text-gray-400" />
                          </div>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            readOnly
                            className="pl-10 block w-full border border-gray-300 bg-gray-50 rounded-md py-2 text-gray-500 cursor-not-allowed"
                          />
                        </div>
                        <p className="mt-1 text-xs text-gray-500">
                          Email değiştirelemez
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="height"
                            className="block text-sm font-medium text-gray-700 mb-1"
                          >
                            Boy (cm)
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <Ruler className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                              type="number"
                              id="height"
                              name="height"
                              value={formData.height}
                              onChange={handleChange}
                              className="pl-10 block w-full border border-gray-300 rounded-md py-2 text-gray-900 focus:ring-blue-500 focus:border-blue-500"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="weight"
                            className="block text-sm font-medium text-gray-700 mb-1"
                          >
                            Kilo (kg)
                          </label>
                          <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <Scale className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                              type="number"
                              id="weight"
                              name="weight"
                              value={formData.weight}
                              onChange={handleChange}
                              className="pl-10 block w-full border border-gray-300 rounded-md py-2 text-gray-900 focus:ring-blue-500 focus:border-blue-500"
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="fitnessGoal"
                          className="block text-sm font-medium text-gray-700 mb-1"
                        >
                          Hedefiniz
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Activity className="h-5 w-5 text-gray-400" />
                          </div>
                          <select
                            id="fitnessGoal"
                            name="fitnessGoal"
                            value={formData.fitnessGoal}
                            onChange={handleChange}
                            className="pl-10 block w-full border border-gray-300 rounded-md py-2 text-gray-900 focus:ring-blue-500 focus:border-blue-500"
                          >
                            <option value="Fat Loss">Yağ Yakma</option>
                            <option value="Muscle Gain">Kas Kazanımı</option>
                            <option value="Maintenance">Kas Korunumu</option>
                            <option value="General Fitness">
                              Genel Fitness
                            </option>
                          </select>
                        </div>
                      </div>

                      <div className="flex justify-end space-x-3">
                        <button
                          type="button"
                          onClick={() => setIsEditing(false)}
                          className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
                        >
                          İptal
                        </button>
                        <button
                          type="submit"
                          disabled={loading}
                          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                        >
                          {loading ? (
                            <span className="flex items-center">
                              <svg
                                className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                              >
                                <circle
                                  className="opacity-25"
                                  cx="12"
                                  cy="12"
                                  r="10"
                                  stroke="currentColor"
                                  strokeWidth="4"
                                ></circle>
                                <path
                                  className="opacity-75"
                                  fill="currentColor"
                                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                ></path>
                              </svg>
                              Kaydediliyor...
                            </span>
                          ) : (
                            "Değişikliği kaydet"
                          )}
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-gray-50 p-4 rounded-lg">
                          <div className="flex">
                            <User className="h-5 w-5 text-gray-500 mr-2" />
                            <span className="text-sm text-gray-500">İsim</span>
                          </div>
                          <div className="mt-1 font-medium text-gray-800">
                            {user?.name || "–"}
                          </div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg">
                          <div className="flex">
                            <Mail className="h-5 w-5 text-gray-500 mr-2" />
                            <span className="text-sm text-gray-500">Email</span>
                          </div>
                          <div className="mt-1 font-medium text-gray-800">
                            {user?.email || "–"}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-gray-50 p-4 rounded-lg">
                          <div className="flex">
                            <Ruler className="h-5 w-5 text-gray-500 mr-2" />
                            <span className="text-sm text-gray-500">Boy</span>
                          </div>
                          <div className="mt-1 font-medium text-gray-800">
                            {user?.height ? `${user.height} cm` : "–"}
                          </div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg">
                          <div className="flex">
                            <Scale className="h-5 w-5 text-gray-500 mr-2" />
                            <span className="text-sm text-gray-500">Kilo</span>
                          </div>
                          <div className="mt-1 font-medium text-gray-800">
                            {user?.weight ? `${user.weight} kg` : "–"}
                          </div>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg">
                          <div className="flex">
                            <Activity className="h-5 w-5 text-gray-500 mr-2" />
                            <span className="text-sm text-gray-500">
                              Hedefiniz
                            </span>
                          </div>
                          <div className="mt-1 font-medium text-gray-800">
                            {user?.fitnessGoal
                              ? user.fitnessGoal
                                  .split("-")
                                  .map(
                                    (word) =>
                                      word.charAt(0).toUpperCase() +
                                      word.slice(1)
                                  )
                                  .join(" ")
                              : "–"}
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-between">
                        <button
                          onClick={handleLogout}
                          className="flex items-center px-4 py-2 text-red-600 hover:text-red-800 transition-colors"
                        >
                          <LogOut className="h-5 w-5 mr-1" />
                          Çıkış
                        </button>
                        <button
                          onClick={() => setIsEditing(true)}
                          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                        >
                          Profil düzenle
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
