import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Clock,
  Flame,
  Heart,
  Printer,
  Share2,
  BookOpen,
  Plus,
  CheckCircle,
} from "lucide-react";

interface Ingredient {
  name: string;
  amount: string;
}

interface NutritionFact {
  name: string;
  amount: string;
  dailyValue?: string;
}

interface Instruction {
  step: number;
  text: string;
}

interface Recipe {
  id: string;
  title: string;
  category: string;
  prepTime: number;
  cookTime: number;
  servings: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  image: string;
  description: string;
  ingredients: Ingredient[];
  instructions: Instruction[];
  nutritionFacts: NutritionFact[];
  fitnessGoal: string[];
}

const RecipeDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);
  const [servings, setServings] = useState(2);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/recipes/${id}`);
        if (!response.ok) throw new Error("Tarif getirilemedi");

        const data = await response.json();

        const transformedRecipe: Recipe = {
          id: data.id,
          title: data.name || "İsimsiz Tarif",
          category: "bilinmiyor",
          prepTime: 10,
          cookTime: 15,
          servings: 1,
          calories: 250,
          protein: 30,
          carbs: 10,
          fat: 5,
          image:
            data.image_url ||
            "https://via.placeholder.com/600x400?text=Tarif+Yolda...",
          description:
            data.description || "Bu tarif için açıklama çok yakında...",
          ingredients: (data.ingredients || []).map((i: any) => ({
            name: i.item || "Malzeme (çok yakında...)",
            amount: i.amount || "Miktar (çok yakında...)",
          })),
          instructions: Array.isArray(data.instructions)
            ? data.instructions.map((step: string, index: number) => ({
                step: index + 1,
                text: step || "Adım açıklaması çok yakında...",
              }))
            : [
                {
                  step: 1,
                  text: data.instructions || "Adım açıklaması çok yakında...",
                },
              ],
          nutritionFacts: [
            { name: "Protein", amount: "30g", dailyValue: "60%" },
            { name: "Karbonhidrat", amount: "10g", dailyValue: "3%" },
            { name: "Yağ", amount: "5g", dailyValue: "7%" },
            { name: "Diğer", amount: "Çok yakında..." },
          ],
          fitnessGoal: [
            data.goal_type?.toLowerCase().replace(/\s/g, "-") || "general",
          ],
        };

        setRecipe(transformedRecipe);
        setServings(transformedRecipe.servings);
      } catch (err) {
        console.error("Tarif getirme hatası:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  const adjustAmount = (
    amount: string,
    originalServings: number,
    newServings: number
  ): string => {
    const match = amount.match(/^([\d.\/]+)\s*(.*)$/);
    if (!match) return amount;

    const [, amountStr, unit] = match;

    let numericAmount: number;
    if (amountStr.includes("/")) {
      const [numerator, denominator] = amountStr.split("/").map(Number);
      numericAmount = numerator / denominator;
    } else {
      numericAmount = parseFloat(amountStr);
    }

    const adjustedAmount = numericAmount * (newServings / originalServings);

    let formattedAmount: string;
    if (adjustedAmount % 1 === 0) {
      formattedAmount = adjustedAmount.toString();
    } else {
      formattedAmount = adjustedAmount.toFixed(1).replace(/\.0$/, "");
    }

    return `${formattedAmount} ${unit}`;
  };

  const increaseServings = () => {
    if (recipe) {
      setServings((prev) => prev + 1);
    }
  };

  const decreaseServings = () => {
    if (recipe && servings > 1) {
      setServings((prev) => prev - 1);
    }
  };

  const toggleLike = () => {
    setLiked(!liked);
  };

  const toggleSave = () => {
    setSaved(!saved);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500"></div>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Tarif bulunamadı
          </h2>
          <Link to="/nutrition" className="text-green-600 hover:text-green-800">
            Beslenme sayfasına geri dön
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-12">
      {/* Recipe Hero */}
      <div
        className="h-72 md:h-96 bg-cover bg-center"
        style={{ backgroundImage: `url(${recipe.image})` }}
      >
        <div className="h-full w-full bg-black bg-opacity-30 flex items-end">
          <div className="container mx-auto px-4 pb-6">
            <Link
              to="/nutrition"
              className="inline-flex items-center text-white mb-4 hover:text-green-200 transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-1" />
              Geri Dön
            </Link>
            <div className="flex flex-wrap items-center mb-2">
              <span className="bg-green-600 text-white text-xs font-medium px-2.5 py-0.5 rounded mr-2 mb-2">
                {recipe.category.charAt(0).toUpperCase() +
                  recipe.category.slice(1)}
              </span>
              {recipe.fitnessGoal.map((goal) => (
                <span
                  key={goal}
                  className="bg-blue-600 text-white text-xs font-medium px-2.5 py-0.5 rounded mr-2 mb-2"
                >
                  {goal
                    .split("-")
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(" ")}
                </span>
              ))}
            </div>
            <h1 className="text-3xl font-bold text-white">{recipe.title}</h1>
            <div className="flex flex-wrap items-center mt-2 text-white">
              <div className="flex items-center mr-4 mb-2">
                <Clock className="h-4 w-4 mr-1" />
                <span className="text-sm">
                  {recipe.prepTime + recipe.cookTime} min total
                </span>
              </div>
              <div className="flex items-center mb-2">
                <Flame className="h-4 w-4 mr-1" />
                <span className="text-sm">
                  {recipe.calories} kcal per serving
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h2 className="text-xl font-semibold mb-3">Bu Tarif Hakkında</h2>
              <p className="text-gray-700 mb-6">{recipe.description}</p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <Clock className="h-5 w-5 text-gray-600 mx-auto mb-1" />
                  <span className="block text-sm text-gray-500">
                    Hazırlık Süresi
                  </span>
                  <span className="block font-medium">
                    {recipe.prepTime} dk
                  </span>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-gray-600 mx-auto mb-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                  <span className="block text-sm text-gray-500">
                    Pişirme Süresi
                  </span>
                  <span className="block font-medium">
                    {recipe.cookTime} dk
                  </span>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-gray-600 mx-auto mb-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                    />
                  </svg>
                  <span className="block text-sm text-gray-500">Porsiyon</span>
                  <span className="block font-medium">{recipe.servings}</span>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <Flame className="h-5 w-5 text-gray-600 mx-auto mb-1" />
                  <span className="block text-sm text-gray-500">Kalori</span>
                  <span className="block font-medium">
                    {recipe.calories} kcal
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <span className="block text-lg font-semibold text-blue-600">
                    {recipe.protein}g
                  </span>
                  <span className="block text-sm text-blue-700">Protein</span>
                </div>
                <div className="text-center p-4 bg-amber-50 rounded-lg">
                  <span className="block text-lg font-semibold text-amber-600">
                    {recipe.carbs}g
                  </span>
                  <span className="block text-sm text-amber-700">
                    Karbonhidrat
                  </span>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <span className="block text-lg font-semibold text-green-600">
                    {recipe.fat}g
                  </span>
                  <span className="block text-sm text-green-700">Yağ</span>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <div className="flex space-x-2">
                  <button
                    onClick={toggleLike}
                    className={`p-2 rounded-full transition-colors ${
                      liked
                        ? "bg-red-100 text-red-600"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    <Heart
                      className={`h-5 w-5 ${liked ? "fill-current" : ""}`}
                    />
                  </button>
                  <button
                    onClick={toggleSave}
                    className={`p-2 rounded-full transition-colors ${
                      saved
                        ? "bg-green-100 text-green-600"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    <BookOpen className="h-5 w-5" />
                  </button>
                  <button className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors">
                    <Share2 className="h-5 w-5" />
                  </button>
                </div>
                <button className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors">
                  <Printer className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Malzemeler</h2>
                <div className="flex items-center border rounded-md">
                  <button
                    onClick={decreaseServings}
                    disabled={servings <= 1}
                    className={`py-1 px-3 ${
                      servings <= 1
                        ? "text-gray-300 cursor-not-allowed"
                        : "text-gray-600"
                    }`}
                  >
                    −
                  </button>
                  <span className="py-1 px-3 border-l border-r">
                    {servings}
                  </span>
                  <button
                    onClick={increaseServings}
                    className="py-1 px-3 text-gray-600"
                  >
                    +
                  </button>
                </div>
              </div>

              <ul className="space-y-2">
                {recipe.ingredients.map((ingredient, index) => (
                  <li
                    key={index}
                    className="flex items-center space-x-3 py-2 border-b border-gray-100 last:border-0"
                  >
                    <input
                      type="checkbox"
                      id={`ingredient-${index}`}
                      className="w-4 h-4 text-green-600 rounded focus:ring-green-500 cursor-pointer"
                    />
                    <label
                      htmlFor={`ingredient-${index}`}
                      className="cursor-pointer flex-grow"
                    >
                      <span className="font-medium">
                        {adjustAmount(
                          ingredient.amount,
                          recipe.servings,
                          servings
                        )}
                      </span>
                      <span className="ml-1">{ingredient.name}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold mb-4">Talimat</h2>

              <ol className="space-y-6">
                {recipe.instructions.map((instruction) => (
                  <li key={instruction.step} className="flex">
                    <div className="flex-shrink-0 mr-4">
                      <div className="flex items-center justify-center w-8 h-8 bg-green-100 text-green-600 font-semibold rounded-full">
                        {instruction.step}
                      </div>
                    </div>
                    <div>
                      <p className="text-gray-700">{instruction.text}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-8 bg-green-50 rounded-lg p-6">
                <h3 className="font-semibold text-green-800 mb-3">
                  Başarı için ipuçları
                </h3>
                <ul className="space-y-2 text-green-700">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-2 flex-shrink-0 mt-0.5" />
                    <span>
                      Doğru Zamanda Tüketin: Maksimum protein sentezi için ana
                      öğünlerinizi antrenmandan sonraki 1-2 saatlik zaman
                      diliminde tüketmeyi hedefleyin.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-2 flex-shrink-0 mt-0.5" />
                    <span>
                      Hazırlığınızı Önceden Yapın: Haftalık yemek
                      hazırlıklarınızı hava geçirmez kaplarda saklayarak zaman
                      kazanın. Bu yöntem, sağlıklı beslenme düzeninizi
                      sürdürmenizi kolaylaştırır.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-2 flex-shrink-0 mt-0.5" />
                    <span>
                      Bitki Bazlı Alternatifleri Keşfedin: Hayvansal protein
                      yerine tofu veya tempeh gibi bitki bazlı protein
                      kaynaklarını kullanarak beslenmenizi çeşitlendirin ve
                      sürdürülebilirliğe katkı sağlayın.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-2 flex-shrink-0 mt-0.5" />
                    <span>
                      Porsiyonları Hedefinize Göre Ayarlayın: Kas kazanımı, kilo
                      kaybı veya korunma hedeflerinize göre tarif porsiyonlarını
                      artırın veya azaltın. Makroları doğru oranda almak
                      ilerlemenizi hızlandırır.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-2 flex-shrink-0 mt-0.5" />
                    <span>
                      Bol Su Tüketin: Besinlerin sindirimi, emilimi ve
                      toksinlerin atılımı için gün boyu yeterli miktarda su
                      içtiğinizden emin olun. Hedef: Günde en az 2-2.5 litre.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-2 flex-shrink-0 mt-0.5" />
                    <span>
                      Yeterli Uyku Alın: Kas gelişimi, yağ yakımı ve hormon
                      dengesi için her gece 7-9 saat kaliteli uyku uyumaya özen
                      gösterin. Uyku, beslenme kadar etkilidir.
                    </span>
                  </li>
                  <h3 className="font-semibold text-red-600 mb-3">
                    Not: Bu ipuçları genel bilgilendirme amaçlıdır.
                  </h3>
                </ul>
              </div>
            </div>
          </div>

          {/* Daha detalı tarif verisi eklenecek
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6 sticky top-4">
              <h2 className="text-xl font-semibold mb-4">Nutrition Facts</h2>
              <p className="text-sm text-gray-500 mb-4">
                Nutrition facts per serving
              </p>

              <div className="border-b pb-2 mb-2">
                <div className="flex justify-between">
                  <span className="font-bold">Calories</span>
                  <span className="font-bold">{recipe.calories}</span>
                </div>
              </div>

              <div className="space-y-1">
                {recipe.nutritionFacts.slice(1).map((fact, index) => (
                  <div
                    key={index}
                    className="flex justify-between py-1 border-b border-gray-100 last:border-0 text-sm"
                  >
                    <span
                      className={
                        fact.name === "Total Fat" ||
                        fact.name === "Protein" ||
                        fact.name === "Carbohydrates"
                          ? "font-medium"
                          : ""
                      }
                    >
                      {fact.name}
                    </span>
                    <div>
                      {fact.amount && (
                        <span className="mr-2">{fact.amount}</span>
                      )}
                      {fact.dailyValue && (
                        <span className="text-gray-500">
                          {fact.dailyValue} DV
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-xs text-gray-500 mt-4">
                * Percent Daily Values (DV) are based on a 2,000 calorie diet.
              </div>
            </div>

            <div className="bg-green-50 rounded-lg p-6">
              <h3 className="font-semibold text-green-800 mb-3">
                Meal Fit for Your Goals
              </h3>
              <div className="space-y-3">
                {recipe.fitnessGoal.map((goal) => (
                  <div key={goal} className="flex items-start">
                    <div className="h-6 w-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 mr-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <p className="text-green-700">
                      {goal === "muscle-gain" &&
                        "Perfect for building muscle with its high protein content. The complete proteins help repair and build muscle tissue after resistance training."}
                      {goal === "maintenance" &&
                        "Balanced macronutrients to maintain your current physique while providing sustained energy for your workouts."}
                      {goal === "fat-loss" &&
                        "Low in calories yet high in protein and fiber to keep you full longer, helping you maintain a caloric deficit."}
                      {goal === "general-fitness" &&
                        "Provides essential nutrients to support overall health and wellness for an active lifestyle."}
                    </p>
                  </div>
                ))}
              </div>

              <button className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md transition-colors flex items-center justify-center">
                <Plus className="h-5 w-5 mr-2" />
                Add to Meal Plan
              </button>
            </div>
          </div>*/}
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;
