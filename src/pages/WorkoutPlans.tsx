import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import {
  Dumbbell,
  Filter,
  Search,
  Clock,
  Target,
  BarChart3,
} from "lucide-react";
import AuthContext from "../context/AuthContext";
import { toast } from "react-toastify";

interface Workout {
  id: string;
  title: string;
  category: string;
  level: string;
  duration: number;
  calories: number;
  image: string;
  description: string;
}

const WorkoutPlans: React.FC = () => {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [filteredWorkouts, setFilteredWorkouts] = useState<Workout[]>([]);
  const [recommendedWorkouts, setRecommendedWorkouts] = useState<Workout[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    category: "",
    level: "",
    duration: "",
  });

  useEffect(() => {
    const fetchWorkouts = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/workouts");
        if (!response.ok) {
          throw new Error("Failed to fetch workouts");
        }
        const rawData = await response.json();
        const data: Workout[] = rawData.map((item: any) => ({
          id: item.id,
          title: item.title,
          category: item.category,
          level: item.level,
          duration: item.duration,
          calories: item.calories || 500,
          image: item.image,
          description: item.description,
        }));
        setWorkouts(data);
        setFilteredWorkouts(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchWorkouts();
  }, []);

  useEffect(() => {
    let result = workouts;

    if (searchTerm) {
      result = result.filter(
        (workout) =>
          workout.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          workout.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filters.category) {
      result = result.filter(
        (workout) => workout.category === filters.category
      );
    }

    if (filters.level) {
      result = result.filter((workout) => workout.level === filters.level);
    }

    if (filters.duration) {
      switch (filters.duration) {
        case "short":
          result = result.filter((workout) => workout.duration <= 30);
          break;
        case "medium":
          result = result.filter(
            (workout) => workout.duration > 30 && workout.duration <= 45
          );
          break;
        case "long":
          result = result.filter((workout) => workout.duration > 45);
          break;
      }
    }

    setFilteredWorkouts(result);
  }, [searchTerm, filters, workouts]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetFilters = () => {
    setFilters({
      category: "",
      level: "",
      duration: "",
    });
    setSearchTerm("");
  };

  useEffect(() => {
    if (!user?.bmi || workouts.length === 0) {
      setRecommendedWorkouts([]);
      return;
    }

    const bmi = user.bmi;
    let recommendedCategories: string[] = [];

    if (bmi < 18.5) {
      recommendedCategories = [
        "kuvvet",
        "core",
        "denge",
        "vücut ağırlığı",
        "mobilite",
        "fonksiyonel",
      ];
    } else if (bmi >= 18.5 && bmi < 25) {
      recommendedCategories = [
        "fonksiyonel",
        "mobilite",
        "core",
        "esneklik",
        "dayanıklılık",
        "ısınma",
        "esneme",
        "yoga",
      ];
    } else if (bmi >= 25 && bmi < 30) {
      recommendedCategories = [
        "kardiyo",
        "fonksiyonel",
        "core",
        "dayanıklılık",
        "ısınma",
        "vücut ağırlığı",
      ];
    } else {
      recommendedCategories = [
        "kardiyo",
        "yoga",
        "mobilite",
        "esneme",
        "ısınma",
        "denge",
      ];
    }

    const filtered = workouts.filter((workout) =>
      recommendedCategories.includes(workout.category)
    );

    setRecommendedWorkouts(filtered);
  }, [user, workouts]);

  const hasRecommendations = recommendedWorkouts.length > 0;

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Egzersiz Planları
            </h1>
            <p className="text-gray-600">
              Fitness hedeflerinize uygun mükemmel antrenmanı bulun ,{" "}
              {recommendedWorkouts.length} adet
            </p>
          </div>
        </div>

        {hasRecommendations && (
          <div className="mb-10">
            <div className="flex items-center mb-4">
              <Target className="h-5 w-5 text-blue-600 mr-2" />
              <h2 className="text-xl font-semibold text-gray-800">
                Senin için önerilen
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recommendedWorkouts.map((workout) => (
                <Link
                  key={workout.id}
                  to={`/workouts/${workout.id}`}
                  className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={workout.image}
                      alt={workout.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-0 right-0 bg-blue-600 text-white px-3 py-1 rounded-bl-lg">
                      <span className="text-sm font-medium">
                        {workout.level}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-lg text-gray-800 mb-2">
                      {workout.title}
                    </h3>
                    <div className="flex items-center text-gray-600 text-sm mb-3">
                      <Clock className="h-4 w-4 mr-1" />
                      <span>{workout.duration} dk</span>
                      <span className="mx-2">•</span>
                      <BarChart3 className="h-4 w-4 mr-1" />
                      <span>{workout.calories} kcal</span>
                    </div>
                    <p className="text-gray-600 text-sm">
                      {workout.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search workouts..."
                value={searchTerm}
                onChange={handleSearchChange}
                className="pl-10 block w-full border border-gray-300 rounded-md py-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <div className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-gray-400" />
                <span className="text-sm text-gray-600">Filtre:</span>
              </div>

              {/* Kategori Filtreleme iptal edildi!
                <select
                  name="category"
                  value={filters.category}
                  onChange={handleFilterChange}
                  className="border border-gray-300 rounded-md py-2 pl-3 pr-8 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">All Categories</option>
                  <option value="strength">Strength</option>
                  <option value="cardio">Cardio</option>
                  <option value="flexibility">Flexibility</option>
                  <option value="core">Core</option>
                </select>
              */}

              <select
                name="level"
                value={filters.level}
                onChange={handleFilterChange}
                className="border border-gray-300 rounded-md py-2 pl-3 pr-8 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Tüm seviyeler</option>
                <option value="beginner">Başlangıç</option>
                <option value="intermediate">İleri seviye</option>
                <option value="advanced">Gelişmiş</option>
              </select>

              <select
                name="duration"
                value={filters.duration}
                onChange={handleFilterChange}
                className="border border-gray-300 rounded-md py-2 pl-3 pr-8 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Tüm Süreler</option>
                <option value="short">Kısa (≤ 30 dk)</option>
                <option value="medium">Orta (31-45 dk)</option>
                <option value="long">Uzun (&gt; 45 dk)</option>
              </select>

              <button
                onClick={resetFilters}
                className="text-blue-600 hover:text-blue-800 text-sm"
              >
                Sıfırla
              </button>
            </div>
          </div>
        </div>

        {filteredWorkouts.length === 0 ? (
          <div className="text-center py-12">
            <Dumbbell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-700 mb-2">
              Egzersiz bulunamadı
            </h3>
            <p className="text-gray-500">
              Filtrelerinizi veya arama teriminizi değiştirmeyi deneyin.
            </p>
            <button
              onClick={resetFilters}
              className="mt-4 text-blue-600 hover:text-blue-800 font-medium"
            >
              Tüm filtreleri sıfırla
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredWorkouts.map((workout) => (
              <Link
                key={workout.id}
                to={`/workouts/${workout.id}`}
                className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={workout.image}
                    alt={workout.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-0 right-0 bg-blue-600 text-white px-3 py-1 rounded-bl-lg">
                    <span className="text-sm font-medium">{workout.level}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-lg text-gray-800 mb-2">
                    {workout.title}
                  </h3>
                  <div className="flex items-center text-gray-600 text-sm mb-3">
                    <Clock className="h-4 w-4 mr-1" />
                    <span>{workout.duration} dk</span>
                    <span className="mx-2">•</span>
                    <BarChart3 className="h-4 w-4 mr-1" />
                    <span>{workout.calories} kcal</span>
                  </div>
                  <p className="text-gray-600 text-sm">{workout.description}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WorkoutPlans;
