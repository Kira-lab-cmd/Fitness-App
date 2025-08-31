import React, { createContext, useState, useEffect, ReactNode } from "react";
import axios from "axios";

interface User {
  _id: string;
  name: string;
  email: string;
  height?: number;
  weight?: number;
  bmi?: number;
  fitnessGoal?: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateUserProfile: (userData: Partial<User>) => Promise<void>;
  userProgress: (
    weight: number,
    fat: number,
    muscle: number,
    notes: string
  ) => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  token: null,
  isAuthenticated: false,
  loading: true,
  error: null,
  login: async () => {},
  register: async () => {},
  logout: () => {},
  updateUserProfile: async () => {},
  userProgress: async () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token")
  );
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [progres, setProgress] = useState<string | null>(null);

  useEffect(() => {
    const loadUser = async () => {
      if (token) {
        try {
          const config = {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          };

          const res = await axios.get(
            "http://localhost:5000/api/users/me",
            config
          );
          setUser(res.data);
          setIsAuthenticated(true);
        } catch (err) {
          localStorage.removeItem("token");
          setToken(null);
          setIsAuthenticated(false);
          setError("Authentication error");
        }
      }
      setLoading(false);
    };

    loadUser();
  }, [token]);

  const login = async (email: string, password: string) => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });
      console.log("Login response:", res.data);

      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);
      setUser(res.data.user);
      setIsAuthenticated(true);
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed");
      throw new Error(err.response?.data?.message || "Login failed");
    }
  };

  const register = async (name: string, email: string, password: string) => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);
      setUser(res.data.user);
      setIsAuthenticated(true);
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || "Registration failed");
      throw new Error(err.response?.data?.message || "Registration failed");
    }
  };

  const userProgress = async (
    weight: number,
    fat: number,
    muscle: number,
    notes: string
  ) => {
    try {
      const res = await axios.post("http://localhost:5000/api/userProgress", {
        weight,
        fat,
        muscle,
        notes,
      });
      setProgress(res.data);
      console.log("Progress response:", res.data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Registration failed");
      throw new Error(err.response?.data?.message || "Registration failed");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
  };

  const updateUserProfile = async (userData: Partial<User>) => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const res = await axios.put(
        "http://localhost:5000/api/users/profile",
        userData,
        config
      );
      setUser(res.data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Update failed");
      throw new Error(err.response?.data?.message || "Update failed");
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        loading,
        error,
        login,
        register,
        logout,
        updateUserProfile,
        userProgress,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
