/*
  # Seed initial data for recipes and workout plans

  This migration adds sample data for:
  1. Recipes
  2. Workout plans
*/

-- Insert sample recipes
INSERT INTO recipes (name, ingredients, instructions, goal_type, source_url, image_url) VALUES
(
  'Izgara Tavuklu Salata',
  '[
    {"item": "Tavuk göğsü", "amount": "200g"},
    {"item": "Roka", "amount": "2 demet"},
    {"item": "Domates", "amount": "2 adet"},
    {"item": "Zeytinyağı", "amount": "2 yemek kaşığı"},
    {"item": "Limon", "amount": "1 adet"}
  ]'::jsonb,
  'Tavuk göğsünü marine edip ızgarada pişirin. Roka ve domatesleri yıkayıp doğrayın. Zeytinyağı ve limon ile soslandırın.',
  'Fat Loss',
  'https://www.nefisyemektarifleri.com/izgara-tavuklu-salata/',
  'https://images.pexels.com/photos/5718071/pexels-photo-5718071.jpeg'
);

-- Insert sample workout plan
INSERT INTO workout_plans (title, description, goal_type, level, duration, image_url, exercises) VALUES
(
  'Yağ Yakımı İçin HIIT',
  'Kısa sürede yüksek yoğunlukta yağ yakımı için tasarlanmış HIIT antrenmanı.',
  'Fat Loss',
  'intermediate',
  30,
  'https://images.pexels.com/photos/3764013/pexels-photo-3764013.jpeg',
  '[
    {
      "name": "Burpees",
      "sets": 3,
      "reps": "45 saniye",
      "rest": "15 saniye",
      "description": "Şınav pozisyonundan zıplayarak ayağa kalkın ve tekrar şınav pozisyonuna dönün."
    },
    {
      "name": "Mountain Climbers",
      "sets": 3,
      "reps": "45 saniye",
      "rest": "15 saniye",
      "description": "Plank pozisyonunda dizleri sırayla göğse çekin."
    }
  ]'::jsonb
);