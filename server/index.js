import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

const app = express();
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

app.use(express.json({ limit: '4mb' }));

const PORT = process.env.PORT || 5000;

const auth = async (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ message: 'Token gerekli.' });

  try {
    const { data: { user }, error } = await supabase.auth.getUser(token);
    if (error || !user) return res.status(401).json({ message: 'Geçersiz token' });

    req.user = user;
    next();
  } catch (err) {
    console.error(err);
    res.status(401).json({ message: 'Yetkilendirme başarısız' });
  }
};

app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body;
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { name },
    },
  });

  if (authError) {
    console.error("Auth Hatası:", authError.message);
    return res.status(400).json({ message: authError.message });
  }

  const user = authData.user;
  const session = authData.session;

  if (!session) {
    return res.status(200).json({
      message: "Kayıt başarılı. Lütfen e-posta adresinizi doğrulayıp giriş yapın."
    });
  }
  const { error: profileError } = await supabase.from('profiles').insert([
    {
      id: user.id,
      name,
      email,
    }
  ]);

  if (profileError) {
    console.error("Profil ekleme hatası:", profileError.message);
    return res.status(400).json({ message: profileError.message });
  }

  res.status(201).json({
    token: session.access_token,
    user: {
      _id: user.id,
      name,
      email,
    },
  });
});



app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) return res.status(400).json({ message: error.message });

  res.json({
    token: data.session.access_token,
    user: {
      _id: data.user.id,
      name: data.user.user_metadata?.name || '',
      email: data.user.email
    }
  });
});

app.get('/api/users/me', auth, async (req, res) => {
  const { data: profile, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', req.user.id)
    .single();

  if (error) {
    return res.status(400).json({ message: error.message });
  }

  res.json({
    ...req.user,
    ...profile
  });
});

app.get('/api/userProgress', auth, async (req, res) => {

  const { weight, fat, muscle, notes } = req.body;

  const inserts = {
    weight,
    fat,
    muscle,
    notes,
    updated_at: new Date()
  };

  const { data: profile, error } = await supabase
    .from('user_progress')
    .insert(inserts)
    .eq('id', req.user.id)
    .single();

  if (error) {
    return res.status(400).json({ message: error.message });
  }

  res.json({
    ...req.user,
    ...profile
  });
});

app.put('/api/users/profile', auth, async (req, res) => {
  const { name, height, weight, bmi, fitnessGoal } = req.body;

  const updates = {
    name,
    height,
    weight,
    bmi,
    fitnessGoal,
    updated_at: new Date()
  };

  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', req.user.id)
    .select();

  if (error) {
    console.log("HATA: ", error.message);
    return res.status(400).json({ message: error.message });
  }

  res.json(data[0]);
});

app.get('/api/recipes', async (req, res) => {
  const { goal_type } = req.query;

  let query = supabase.from('recipes').select('*');

  if (goal_type) {
    query = query.eq('goal_type', goal_type);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Tarif çekme hatası:", error.message);
    return res.status(500).json({ message: "Tarifler alınamadı." });
  }

  res.json(data);
});

app.get('/api/recipes/:id', async (req, res) => {
  const { id } = req.params;

  const { data, error } = await supabase
    .from('recipes')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error("Tarif detay hatası:", error.message);
    return res.status(404).json({ message: "Tarif bulunamadı." });
  }

  res.json(data);
});

app.get('/api/workouts', async (req, res) => {
  const { goal_type } = req.query;

  let query = supabase.from('workout_detail').select('*');

  if (goal_type) {
    query = query.eq('goal_type', goal_type);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Antrenman çekme hatası:", error.message);
    return res.status(500).json({ message: "Antrenmanlar alınamadı." });
  }

  res.json(data);
});

app.get('/api/dashboard', async (req, res) => {

  let query = supabase.from('profiles').select('*');

  const { data, error } = await query;

  if (error) {
    console.error("Antrenman çekme hatası:", error.message);
    return res.status(500).json({ message: "Antrenmanlar alınamadı." });
  }

  res.json(data);
});

app.get('/api/workouts/:id', async (req, res) => {
  const { id } = req.params;

  const { data, error } = await supabase
    .from('workout_detail')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error("Antrenman detay hatası:", error.message);
    return res.status(404).json({ message: "Antrenman bulunamadı." });
  }

  res.json(data);
});


// SERVER START
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
