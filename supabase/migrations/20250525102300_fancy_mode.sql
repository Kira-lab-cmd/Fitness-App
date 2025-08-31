/*
  # Add workout plans table

  1. New Tables
    - `workout_plans`
      - `id` (uuid, primary key)
      - `title` (text)
      - `description` (text)
      - `goal_type` (text)
      - `level` (text)
      - `duration` (integer)
      - `image_url` (text)
      - `exercises` (jsonb)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS
    - Add policies for authenticated users
*/

CREATE TABLE IF NOT EXISTS workout_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  goal_type text NOT NULL,
  level text NOT NULL,
  duration integer NOT NULL,
  image_url text,
  exercises jsonb NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE workout_plans ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Anyone can view workout plans"
  ON workout_plans
  FOR SELECT
  TO authenticated
  USING (true);

-- Create indexes
CREATE INDEX idx_workout_plans_goal_type ON workout_plans(goal_type);
CREATE INDEX idx_workout_plans_level ON workout_plans(level);