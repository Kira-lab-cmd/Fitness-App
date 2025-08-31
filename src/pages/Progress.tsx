import React, { useState, useContext } from "react";
import ProgressChart from "../components/progress/ProgressChart";
import ProgressForm from "../components/progress/ProgressForm";
import type { UserProgress } from "../types";
import AuthContext from "../context/AuthContext";

const Progress: React.FC = () => {
  const [progressData, setProgressData] = useState<UserProgress[]>([]);
  const { userProgress } = useContext(AuthContext);
  const handleAddProgress = async (
    data: Omit<UserProgress, "id" | "userId" | "date">
  ) => {
    const newEntry: UserProgress = {
      id: Date.now().toString(),
      userId: "user-123",
      date: new Date().toISOString(),
      ...data,
    };
    setProgressData((prev) => [...prev, newEntry]);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">İlerleme Takibi</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-semibold mb-4">İlerleme Grafikleriniz</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-medium mb-2">Kilo (kg)</h3>
              <ProgressChart
                data={progressData}
                metric="weight"
                color="#3b82f6"
              />
            </div>
            <div>
              <h3 className="text-lg font-medium mb-2">Vücut Yağ (%)</h3>
              <ProgressChart
                data={progressData}
                metric="bodyFat"
                color="#ef4444"
              />
            </div>
            <div>
              <h3 className="text-lg font-medium mb-2"> Kas Kütlesi (%)</h3>
              <ProgressChart
                data={progressData}
                metric="muscleMass"
                color="#10b981"
              />
            </div>
          </div>
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-4">
            İlerlemenizi Güncelleyin
          </h2>
          <ProgressForm onSubmit={handleAddProgress} />
        </div>
      </div>
    </div>
  );
};

export default Progress;
