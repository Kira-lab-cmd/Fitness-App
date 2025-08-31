import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Calculator, ArrowRight } from "lucide-react";
import { toast } from "react-toastify";
import AuthContext from "../context/AuthContext";

interface BmiResult {
  bmi: number;
  category: string;
  colorClass: string;
  recommendation: string;
}

const BmiCalculator: React.FC = () => {
  const { user, isAuthenticated, updateUserProfile } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    height: user?.height || "",
    weight: user?.weight || "",
    fitnessGoal: user?.fitnessGoal || "Fat Loss",
  });

  const [result, setResult] = useState<BmiResult | null>(null);
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        height: user.height || "",
        weight: user.weight || "",
        fitnessGoal: user.fitnessGoal || "Fat Loss",
      });

      if (user.height && user.weight) {
        calculateBMI(user.height, user.weight);
      }
    }
  }, [user]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const getBmiCategory = (
    bmi: number
  ): { category: string; colorClass: string; recommendation: string } => {
    if (bmi <= 16) {
      return {
        category: "Underweight",
        colorClass: "text-red-600",
        recommendation:
          "Uzman desteği almanızı öneriyoruz. Bu yüzden sizin için bir plan oluşturamadık.",
      };
    }
    if (bmi > 16 && bmi < 18.5) {
      return {
        category: "Zayıf",
        colorClass: "text-blue-600",
        recommendation:
          "Kas geliştirmeye ve besin değeri yüksek gıdalarla kalori alımını artırmaya odaklanın.",
      };
    } else if (bmi >= 18.5 && bmi < 25) {
      return {
        category: "Normal Kilo",
        colorClass: "text-green-600",
        recommendation:
          "Dengeli beslenme ve düzenli egzersizle sağlıklı kilonuzu koruyun.",
      };
    } else if (bmi >= 25 && bmi < 30) {
      return {
        category: "Şişman",
        colorClass: "text-yellow-600",
        recommendation:
          "Kalori kontrolü ve fiziksel aktivitenin artırılması yoluyla ılımlı kilo kaybına odaklanın.",
      };
    } else {
      return {
        category: "Obez",
        colorClass: "text-red-600",
        recommendation:
          "Yapılandırılmış bir diyet ve egzersiz planı ile, mümkünse profesyonel rehberlik eşliğinde kilo vermeyi önceliklendirin.",
      };
    }
  };

  const calculateBMI = (height: number | string, weight: number | string) => {
    let heightNum = Number(height);
    let weightNum = Number(weight);
    if (
      heightNum >= 250 ||
      weightNum >= 250 ||
      heightNum <= 150 ||
      weightNum <= 35
    ) {
      toast.error(
        "Boy veya Kilo değerleri çok dengesiz. Lütfen geçerli değerler girin."
      );
      return;
    }
    if (unit === "imperial") {
      heightNum = heightNum * 0.0254;
      weightNum = weightNum * 0.453592;
    } else {
      heightNum = heightNum / 100; //
    }
    if (heightNum && weightNum) {
      const bmi = weightNum / (heightNum * heightNum);
      const roundedBmi = Math.round(bmi * 10) / 10;
      const category = getBmiCategory(roundedBmi);
      if (roundedBmi <= 16) {
        toast.error(
          "BMI değeriniz yaşamsal risk olduğuna işaret ediyor. Uzman desteği almanızı öneriyoruz. Bu yüzden sizin için bir plan oluşturamadık."
        );
      }
      if (roundedBmi < 18.5 && roundedBmi > 16) {
        toast.error(
          "BMI değeri düşük. Yağsız kas kütlesi veya beslenme eksikliği olabilir."
        );
      }

      if (roundedBmi >= 40) {
        toast.error(
          "BMI değeri çok yüksek. Bu durum ciddi obeziteye işaret eder ve sağlık açısından yaşamsal risk taşıyabilir. Mutlaka profesyonel destek alın."
        );
      }
      if (roundedBmi >= 35) {
        toast.error(
          "BMI değeri obezite sınıf II seviyesinde. Kalp hastalıkları, diyabet gibi riskler artar. Sağlık uzmanına başvurmanız tavsiye edilir."
        );
      }

      setResult({
        bmi: roundedBmi,
        ...category,
      });

      return roundedBmi;
    }

    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const bmi = calculateBMI(formData.height, formData.weight);

    if (isAuthenticated && bmi) {
      setLoading(true);

      try {
        await updateUserProfile({
          height: Number(formData.height),
          weight: Number(formData.weight),
          bmi,
          fitnessGoal: formData.fitnessGoal,
        });

        toast.success("BMI Hesaplandı ve profil güncellendi!");
      } catch (error) {
        toast.error("Profil güncelleme başarısız");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleContinue = () => {
    if (isAuthenticated) {
      navigate("/workouts");
    } else {
      navigate("/register");
    }
  };

  return (
    <div className="min-h-[80vh] bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="bg-blue-600 p-6 text-white">
              <div className="flex items-center">
                <Calculator className="h-8 w-8 mr-3" />
                <h2 className="text-2xl font-bold">BMI Hesaplayıcı</h2>
              </div>
              <p className="mt-2 text-blue-100">
                Vücut Kitle İndeksinizi hesaplayın ve kişiselleştirilmiş
                öneriler alın
              </p>
            </div>

            <div className="p-6">
              <div className="bg-blue-50 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-blue-800 mb-2">BMI Nedir?</h3>
                <p className="text-blue-700 text-sm">
                  Vücut Kitle İndeksi (BMI), bir kişinin boyuna göre kilosunun
                  ölçüsüdür. Sağlıklı kiloda, fazla kiloda veya zayıf kiloda
                  olup olmadığınızı gösteren yararlı bir göstergedir ve fitness
                  ihtiyaçlarınızı belirlemenize yardımcı olabilir.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="flex justify-center mb-4">
                  <div
                    className="inline-flex rounded-md shadow-sm"
                    role="group"
                  >
                    <button
                      type="button"
                      className={`px-4 py-2 text-sm font-medium rounded-l-lg ${
                        unit === "metric"
                          ? "bg-blue-600 text-white"
                          : "bg-white text-gray-700 hover:bg-gray-100"
                      } border border-gray-300`}
                      onClick={() => setUnit("metric")}
                    >
                      Metrik (cm/kg)
                    </button>
                    <button
                      type="button"
                      className={`px-4 py-2 text-sm font-medium rounded-r-lg ${
                        unit === "imperial"
                          ? "bg-blue-600 text-white"
                          : "bg-white text-gray-700 hover:bg-gray-100"
                      } border border-gray-300`}
                      onClick={() => setUnit("imperial")}
                    >
                      Imperial (in/lbs)
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="height"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Boy ({unit === "metric" ? "cm" : "inches"})
                    </label>
                    <input
                      type="number"
                      id="height"
                      name="height"
                      value={formData.height}
                      onChange={handleChange}
                      required
                      min="1"
                      placeholder={unit === "metric" ? "e.g. 175" : "e.g. 69"}
                      className="block w-full border border-gray-300 rounded-md py-3 px-4 text-gray-900 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="weight"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Kilo ({unit === "metric" ? "kg" : "lbs"})
                    </label>
                    <input
                      type="number"
                      id="weight"
                      name="weight"
                      value={formData.weight}
                      onChange={handleChange}
                      required
                      min="1"
                      placeholder={unit === "metric" ? "e.g. 70" : "e.g. 155"}
                      className="block w-full border border-gray-300 rounded-md py-3 px-4 text-gray-900 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="fitnessGoal"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Fitness hedefiniz nedir?
                  </label>
                  <select
                    id="fitnessGoal"
                    name="fitnessGoal"
                    value={formData.fitnessGoal}
                    onChange={handleChange}
                    className="block w-full border border-gray-300 rounded-md py-3 px-4 text-gray-900 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="Fat Loss">Yağ Kaybetme</option>
                    <option value="Muscle Gain">Kas Kazanımı</option>
                    <option value="Maintenance">Kas Korunumu</option>
                    <option value="General Fitness">Genel Fitness</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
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
                      İşleniyor...
                    </span>
                  ) : (
                    "BMI Hesapla"
                  )}
                </button>
              </form>

              {result && (
                <div className="mt-8 border-t pt-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    Sonucunuz
                  </h3>

                  <div className="bg-gray-50 rounded-lg p-6">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-gray-600 font-medium">
                        BMI değeriniz
                      </span>
                      <span
                        className={`text-2xl font-bold ${result.colorClass}`}
                      >
                        {result.bmi}
                      </span>
                    </div>

                    <div className="flex justify-between items-center mb-6">
                      <span className="text-gray-600 font-medium">
                        Kategori
                      </span>
                      <span
                        className={`text-lg font-semibold ${result.colorClass}`}
                      >
                        {result.category}
                      </span>
                    </div>

                    <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden mb-6">
                      <div
                        className={`h-full ${
                          result.category === "Zayıf"
                            ? "bg-blue-500 w-1/5"
                            : result.category === "Normal Kilo"
                            ? "bg-green-500 w-2/5"
                            : result.category === "Şişman"
                            ? "bg-yellow-500 w-3/5"
                            : "bg-red-500 w-4/5"
                        }`}
                      ></div>
                    </div>

                    <div className="flex justify-between text-xs text-gray-500 mb-6">
                      <span>Zayıf</span>
                      <span>Normal</span>
                      <span>Kilolu</span>
                      <span>Obez</span>
                    </div>

                    {result.bmi <= 16 || result.bmi >= 30 ? (
                      <div className="text-red-600 text-center font-medium mt-4">
                        Uzman desteği almanızı öneriyoruz. Bu yüzden sizin için
                        bir plan oluşturamadık.
                      </div>
                    ) : (
                      <div className="bg-blue-50 p-4 rounded-lg mb-6">
                        <h4 className="font-semibold text-blue-800 mb-2">
                          Öneri
                        </h4>
                        <p className="text-blue-700 text-sm">
                          {result.recommendation}
                        </p>
                      </div>
                    )}

                    {result.bmi <= 16 || result.bmi >= 30 ? null : (
                      <button
                        type="button"
                        onClick={handleContinue}
                        className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                      >
                        {isAuthenticated
                          ? "View Workout Plans"
                          : "Kişiselleştirilmiş Planlar için Hesap Oluşturun"}
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BmiCalculator;
