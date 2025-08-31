export interface User {
  _id: string;
  name: string;
  email: string;
  height?: number;
  weight?: number;
  bmi?: number;
  fitnessGoal?: string;
}

export interface UserProgress {
  id: string;
  userId: string;
  date: string;
  weight: number;
  bodyFat: number;
  muscleMass: number;
  notes?: string;
}

export interface Recipe {
  id: string;
  name: string;
  ingredients: Array<{
    item: string;
    amount: string;
  }>;
  instructions: string;
  goalType: string;
  sourceUrl?: string;
  imageUrl?: string;
}

export interface WorkoutPlan {
  id: string;
  title: string;
  description: string;
  goalType: string;
  level: string;
  duration: number;
  imageUrl?: string;
  exercises: Array<{
    name: string;
    sets: number;
    reps: string;
    rest: string;
    description: string;
  }>;
}