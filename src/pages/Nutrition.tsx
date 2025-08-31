import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { Search, Filter, Clock, Utensils, Target } from "lucide-react";
import AuthContext from "../context/AuthContext";

interface Recipe {
  id: string;
  title: string;
  category: string;
  prepTime: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  image: string;
  description: string;
  fitnessGoal: string[];
}

const Nutrition: React.FC = () => {
  const { user } = useContext(AuthContext);

  const [loading, setLoading] = useState(true);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [filteredRecipes, setFilteredRecipes] = useState<Recipe[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const normalizeGoal = (goal: string) => {
    switch (goal.toLowerCase()) {
      case "fat-loss":
      case "fat loss":
        return "Fat Loss";
      case "muscle-gain":
      case "muscle gain":
        return "Muscle Gain";
      case "maintenance":
        return "Maintenance";
      case "general-fitness":
      case "general fitness":
        return "General Fitness";
      default:
        return "";
    }
  };

  const [filters, setFilters] = useState({
    category: "",
    fitnessGoal: user ? normalizeGoal(user.fitnessGoal as string) : "",
  });

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/recipes");
        const rawData = await response.json();

        const data: Recipe[] = rawData.map((item: any) => ({
          id: item.id,
          title: item.name,
          category: item.goal_type || "General",
          prepTime: item.prep_time || 20,
          calories: item.calories || 250,
          protein: item.protein || 20,
          carbs: item.carbs || 10,
          fat: item.fat || 5,
          image: item.image_url,
          description: item.instructions || "No description",
          fitnessGoal: [item.goal_type],
        }));
        setRecipes(data);
        setFilteredRecipes(data);
      } catch (error) {
        console.error("Failed to fetch recipes:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, []);

  useEffect(() => {
    let result = recipes;

    if (searchTerm) {
      result = result.filter(
        (recipe) =>
          recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          recipe.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filters.category) {
      result = result.filter(
        (recipe) =>
          recipe.category.toLowerCase() === filters.category.toLowerCase()
      );
    }

    if (filters.fitnessGoal) {
      result = result.filter((recipe) =>
        recipe.fitnessGoal.some(
          (goal) => normalizeGoal(goal) === filters.fitnessGoal
        )
      );
    }
    setFilteredRecipes(result);
  }, [searchTerm, filters, recipes]);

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
      fitnessGoal: user?.fitnessGoal || "",
    });
    setSearchTerm("");
  };

  const getRecommendedRecipes = () => {
    if (!user?.fitnessGoal) return [];
    return recipes.filter((recipe) =>
      recipe.fitnessGoal.includes(user.fitnessGoal as string)
    );
  };

  const recommendedRecipes = getRecommendedRecipes();
  const hasRecommendations = recommendedRecipes.length > 0;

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
              Beslenme Rehberi
            </h1>
            <p className="text-gray-600">
              Fitness yolculuğunuz için sağlıklı tarifler{" "}
            </p>
          </div>
        </div>

        {hasRecommendations && (
          <div className="mb-10">
            <div className="flex items-center mb-4">
              <Target className="h-5 w-5 text-green-600 mr-2" />
              <h2 className="text-xl font-semibold text-gray-800">
                Hedefiniz için önerilenler : {recommendedRecipes.length} Tarif
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recommendedRecipes.map((recipe) => (
                <Link
                  key={recipe.id}
                  to={`/nutrition/${recipe.id}`}
                  className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={recipe.image}
                      alt={recipe.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-0 right-0 bg-green-600 text-white px-3 py-1 rounded-bl-lg">
                      <span className="text-sm font-medium">
                        {recipe.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-lg text-gray-800 mb-2">
                      {recipe.title}
                    </h3>
                    <div className="flex items-center text-gray-600 text-sm mb-3">
                      <Clock className="h-4 w-4 mr-1" />
                      <span>{recipe.prepTime} dk</span>
                      <span className="mx-2">•</span>
                      <span>{recipe.calories} kcal</span>
                    </div>
                    <p className="text-gray-600 text-sm">
                      {recipe.description}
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
                placeholder="Ara"
                value={searchTerm}
                onChange={handleSearchChange}
                className="pl-10 block w-full border border-gray-300 rounded-md py-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>

            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <div className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-gray-400" />
                <span className="text-sm text-gray-600">Filtre:</span>
              </div>

              <select
                name="category"
                value={filters.category}
                onChange={handleFilterChange}
                className="border border-gray-300 rounded-md py-2 pl-3 pr-8 focus:ring-green-500 focus:border-green-500"
              >
                <option value="">Tümü</option>
                <option value="breakfast">Kahvaltı</option>
                <option value="lunch">Öğle Yemeği</option>
                <option value="dinner">Akşam Yemeği</option>
                <option value="snack">Atıştırmalık</option>
              </select>

              <select
                name="fitnessGoal"
                value={filters.fitnessGoal}
                onChange={handleFilterChange}
                className="border border-gray-300 rounded-md py-2 pl-3 pr-8 focus:ring-green-500 focus:border-green-500"
              >
                <option value="">Tümü</option>
                <option value="Fat Loss">Yağ yakma</option>
                <option value="Muscle Gain">Kas Kazanımı</option>
                <option value="Maintenance">Kas Korunumu</option>
                <option value="General Fitness">Genel</option>
              </select>

              <button
                onClick={resetFilters}
                className="text-green-600 hover:text-green-800 text-sm"
              >
                Sıfırla
              </button>
            </div>
          </div>
        </div>

        {filteredRecipes.length === 0 ? (
          <div className="text-center py-12">
            <Utensils className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-700 mb-2">
              Tarif bulunamadı {filteredRecipes.length}
            </h3>
            <p className="text-gray-500">
              Filtrelerinizi veya arama teriminizi değiştirmeyi deneyin.
            </p>
            <button
              onClick={resetFilters}
              className="mt-4 text-green-600 hover:text-green-800 font-medium"
            >
              Tüm filtreleri sıfırla
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecipes.map((recipe) => (
              <Link
                key={recipe.id}
                to={`/nutrition/${recipe.id}`}
                className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-0 right-0 bg-green-600 text-white px-3 py-1 rounded-bl-lg">
                    <span className="text-sm font-medium">
                      {recipe.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-lg text-gray-800 mb-2">
                    {recipe.title}
                  </h3>
                  <div className="flex items-center text-gray-600 text-sm mb-3">
                    <Clock className="h-4 w-4 mr-1" />
                    <span>{recipe.prepTime} dk</span>
                    <span className="mx-2">•</span>
                    <span>{recipe.calories} kcal</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mb-3">
                    <div className="bg-gray-50 rounded p-1 text-center">
                      <div className="text-xs text-gray-500">Protein</div>
                      <div className="font-medium text-gray-800">
                        {recipe.protein}g
                      </div>
                    </div>
                    <div className="bg-gray-50 rounded p-1 text-center">
                      <div className="text-xs text-gray-500">Karbonhidrat</div>
                      <div className="font-medium text-gray-800">
                        {recipe.carbs}g
                      </div>
                    </div>
                    <div className="bg-gray-50 rounded p-1 text-center">
                      <div className="text-xs text-gray-500">Yağ</div>
                      <div className="font-medium text-gray-800">
                        {recipe.fat}g
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm">{recipe.description}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Nutrition;
