import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Clock,
  Flame,
  BarChart3,
  Award,
  Play,
  Pause,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  ThumbsUp,
  Check,
} from "lucide-react";

interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  restTime: number;
  description: string;
  muscles: string[];
  image: string;
}

interface Workout {
  id: string;
  title: string;
  category: string;
  level: string;
  duration: number;
  calories: number;
  image: string;
  description: string;
  exercises: Exercise[];
}

const WorkoutDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [workout, setWorkout] = useState<Workout | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [expandedExercises, setExpandedExercises] = useState<string[]>([]);
  const [completedExercises, setCompletedExercises] = useState<string[]>([]);

  useEffect(() => {
    const fetchWorkoutDetail = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/workouts/${id}`
        );
        if (!response.ok) {
          throw new Error("Failed to fetch workout detail");
        }
        const data = await response.json();
        setWorkout(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchWorkoutDetail();
  }, [id]);

  const toggleExerciseExpansion = (exerciseId: string) => {
    setExpandedExercises((prev) => {
      if (prev.includes(exerciseId)) {
        return prev.filter((id) => id !== exerciseId);
      } else {
        return [...prev, exerciseId];
      }
    });
  };

  const toggleExerciseCompletion = (exerciseId: string) => {
    setCompletedExercises((prev) => {
      if (prev.includes(exerciseId)) {
        return prev.filter((id) => id !== exerciseId);
      } else {
        return [...prev, exerciseId];
      }
    });
  };

  const goToNextExercise = () => {
    if (workout && currentExerciseIndex < workout.exercises.length - 1) {
      setCurrentExerciseIndex((prev) => prev + 1);
    }
  };

  const goToPrevExercise = () => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex((prev) => prev - 1);
    }
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const isExerciseCompleted = (exerciseId: string) => {
    return completedExercises.includes(exerciseId);
  };

  const getProgressPercentage = () => {
    if (!workout) return 0;
    return (completedExercises.length / workout.exercises.length) * 100;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!workout) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Egzersiz bulunamadı
          </h2>
          <Link to="/workouts" className="text-blue-600 hover:text-blue-800">
            Antrenmanlara Geri Dön
          </Link>
        </div>
      </div>
    );
  }

  const currentExercise = workout.exercises[currentExerciseIndex];

  return (
    <div className="bg-gray-50 min-h-screen pb-12">
      <div
        className="h-64 bg-cover bg-center"
        style={{ backgroundImage: `url(${workout.image})` }}
      >
        <div className="h-full w-full bg-black bg-opacity-50 flex items-end">
          <div className="container mx-auto px-4 pb-6">
            <Link
              to="/workouts"
              className="inline-flex items-center text-white mb-4 hover:text-blue-200 transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-1" />
              Antrenmanlara Geri Dön
            </Link>
            <h1 className="text-3xl font-bold text-white">{workout.title}</h1>
            <div className="flex flex-wrap items-center mt-2 text-white">
              <span className="bg-blue-600 text-white text-xs font-medium px-2.5 py-0.5 rounded mr-2">
                {workout.category.charAt(0).toUpperCase() +
                  workout.category.slice(1)}
              </span>
              <span className="bg-blue-600 text-white text-xs font-medium px-2.5 py-0.5 rounded mr-2">
                {workout.level.charAt(0).toUpperCase() + workout.level.slice(1)}
              </span>
              <div className="flex items-center mr-4 mt-2 sm:mt-0">
                <Clock className="h-4 w-4 mr-1" />
                <span className="text-sm">{workout.duration} dk</span>
              </div>
              <div className="flex items-center mt-2 sm:mt-0">
                <Flame className="h-4 w-4 mr-1" />
                <span className="text-sm">{workout.calories} kcal</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h2 className="text-xl font-semibold mb-3">
                Bu Egzersiz Hakkında
              </h2>
              <p className="text-gray-700 mb-6">{workout.description}</p>

              <div className="flex flex-wrap items-center mb-4">
                <div className="flex items-center bg-blue-50 text-blue-700 rounded-full px-3 py-1 mr-2 mb-2">
                  <Award className="h-4 w-4 mr-1" />
                  <span className="text-sm">
                    {workout.level.charAt(0).toUpperCase() +
                      workout.level.slice(1)}{" "}
                  </span>
                </div>
                <div className="flex items-center bg-blue-50 text-blue-700 rounded-full px-3 py-1 mr-2 mb-2">
                  <Clock className="h-4 w-4 mr-1" />
                  <span className="text-sm">{workout.duration} dakika</span>
                </div>
                <div className="flex items-center bg-blue-50 text-blue-700 rounded-full px-3 py-1 mr-2 mb-2">
                  <Flame className="h-4 w-4 mr-1" />
                  <span className="text-sm">{workout.calories} kalori</span>
                </div>
                <div className="flex items-center bg-blue-50 text-blue-700 rounded-full px-3 py-1 mb-2">
                  <BarChart3 className="h-4 w-4 mr-1" />
                  <span className="text-sm">
                    {workout.exercises.length} egzersiz
                  </span>
                </div>
              </div>

              <div className="mb-4">
                <h3 className="text-lg font-medium mb-2">İlerlemeniz</h3>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
                    style={{ width: `${getProgressPercentage()}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-sm text-gray-500 mt-1">
                  <span>
                    {completedExercises.length} / {workout.exercises.length}{" "}
                    tamamlandı
                  </span>
                  <span>{Math.round(getProgressPercentage())}%</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold mb-4">Egzersiz Listesi</h2>

              <div className="space-y-4">
                {workout.exercises.map((exercise, index) => (
                  <div
                    key={exercise.id}
                    className={`border rounded-lg overflow-hidden ${
                      isExerciseCompleted(exercise.id)
                        ? "border-green-300 bg-green-50"
                        : "border-gray-200"
                    }`}
                  >
                    <div
                      className={`flex items-center justify-between p-4 cursor-pointer ${
                        currentExerciseIndex === index ? "bg-blue-50" : ""
                      }`}
                      onClick={() => toggleExerciseExpansion(exercise.id)}
                    >
                      <div className="flex items-center">
                        <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mr-3">
                          {isExerciseCompleted(exercise.id) ? (
                            <Check className="h-5 w-5" />
                          ) : (
                            <span>{index + 1}</span>
                          )}
                        </div>
                        <div>
                          <h3 className="font-medium">{exercise.name}</h3>
                          <div className="text-sm text-gray-500">
                            {exercise.sets} sets × {exercise.reps} •{" "}
                            {exercise.restTime}s rest
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleExerciseCompletion(exercise.id);
                          }}
                          className={`mr-2 p-1 rounded-full ${
                            isExerciseCompleted(exercise.id)
                              ? "text-green-600 hover:text-green-700"
                              : "text-gray-400 hover:text-gray-600"
                          }`}
                        >
                          <ThumbsUp className="h-5 w-5" />
                        </button>
                        {expandedExercises.includes(exercise.id) ? (
                          <ChevronUp className="h-5 w-5 text-gray-400" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-gray-400" />
                        )}
                      </div>
                    </div>

                    {expandedExercises.includes(exercise.id) && (
                      <div className="px-4 pb-4">
                        <div className="flex flex-col md:flex-row">
                          <div className="md:w-1/3 mb-3 md:mb-0 md:mr-4">
                            <img
                              src={exercise.image}
                              alt={exercise.name}
                              className="rounded-lg w-full h-48 object-cover"
                            />
                          </div>
                          <div className="md:w-2/3">
                            <h4 className="font-medium mb-2">Talimatlar</h4>
                            <p className="text-gray-700 text-sm mb-3">
                              {exercise.description}
                            </p>
                            <div>
                              <h4 className="font-medium mb-1">
                                Hedef kas grubu
                              </h4>
                              <div className="flex flex-wrap">
                                {exercise.muscles.map((muscle) => (
                                  <span
                                    key={muscle}
                                    className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded mr-1 mb-1"
                                  >
                                    {muscle}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-4">
              <h2 className="text-xl font-semibold mb-4"> Egzersiz Oynatıcı</h2>

              <div className="border rounded-lg overflow-hidden mb-4">
                <img
                  src={currentExercise.image}
                  alt={currentExercise.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-1">
                    {currentExercise.name}
                  </h3>
                  <p className="text-gray-500 text-sm mb-3">
                    {currentExercise.sets} sets × {currentExercise.reps} •{" "}
                    {currentExercise.restTime}s rest
                  </p>
                  <p className="text-gray-700 text-sm">
                    {currentExercise.description}
                  </p>
                </div>
              </div>

              <div className="flex justify-center items-center mb-6">
                <button
                  onClick={goToPrevExercise}
                  disabled={currentExerciseIndex === 0}
                  className={`bg-white border border-gray-300 rounded-full p-2 ${
                    currentExerciseIndex === 0
                      ? "text-gray-300 cursor-not-allowed"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>

                <button
                  onClick={togglePlayPause}
                  className="mx-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-3 transition-colors"
                >
                  {isPlaying ? (
                    <Pause className="h-6 w-6" />
                  ) : (
                    <Play className="h-6 w-6" />
                  )}
                </button>

                <button
                  onClick={goToNextExercise}
                  disabled={
                    currentExerciseIndex === workout.exercises.length - 1
                  }
                  className={`bg-white border border-gray-300 rounded-full p-2 ${
                    currentExerciseIndex === workout.exercises.length - 1
                      ? "text-gray-300 cursor-not-allowed"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>

              <div>
                <div className="flex justify-between text-sm text-gray-500 mb-1">
                  <span>İlerleyişin</span>
                  <span>
                    {currentExerciseIndex + 1} / {workout.exercises.length}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
                  <div
                    className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
                    style={{
                      width: `${
                        ((currentExerciseIndex + 1) /
                          workout.exercises.length) *
                        100
                      }%`,
                    }}
                  ></div>
                </div>
              </div>

              <button
                onClick={() => toggleExerciseCompletion(currentExercise.id)}
                className={`w-full py-2 px-4 rounded-md flex items-center justify-center transition-colors ${
                  isExerciseCompleted(currentExercise.id)
                    ? "bg-green-100 text-green-700 hover:bg-green-200"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                {isExerciseCompleted(currentExercise.id) ? (
                  <>
                    <Check className="mr-2 h-5 w-5" />
                    Completed
                  </>
                ) : (
                  "Tamamlandı olarak işaretle"
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkoutDetail;
