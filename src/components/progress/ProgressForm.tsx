import React, { useState, useContext } from "react";
import { toast } from "react-toastify";
import { Weight } from "lucide-react";

interface ProgressFormProps {
  onSubmit: (data: {
    weight: number;
    bodyFat: number;
    muscleMass: number;
    notes?: string;
  }) => Promise<void>;
}

const ProgressForm: React.FC<ProgressFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    weight: "",
    bodyFat: "",
    muscleMass: "",
    notes: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await onSubmit({
        weight: Number(formData.weight),
        bodyFat: Number(formData.bodyFat),
        muscleMass: Number(formData.muscleMass),
        notes: formData.notes,
      });
      await userProgress(
        formData.weight,
        formData.bodyFat,
        formData.muscleMass,
        formData.notes
      );

      setFormData({
        weight: "",
        bodyFat: "",
        muscleMass: "",
        notes: "",
      });

      toast.success("İlerleme başarıyla güncellendi!");
    } catch (error) {
      toast.error("İlerleme güncellenemedi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          htmlFor="weight"
          className="block text-sm font-medium text-gray-700"
        >
          Ağırlık (kg)
        </label>
        <input
          type="number"
          id="weight"
          name="weight"
          step="0.1"
          required
          value={formData.weight}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
        />
      </div>

      <div>
        <label
          htmlFor="bodyFat"
          className="block text-sm font-medium text-gray-700"
        >
          Vücut Yağı %
        </label>
        <input
          type="number"
          id="bodyFat"
          name="bodyFat"
          step="0.1"
          required
          value={formData.bodyFat}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
        />
      </div>

      <div>
        <label
          htmlFor="muscleMass"
          className="block text-sm font-medium text-gray-700"
        >
          Kas Kütlesi %
        </label>
        <input
          type="number"
          id="muscleMass"
          name="muscleMass"
          step="0.1"
          required
          value={formData.muscleMass}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
        />
      </div>

      <div>
        <label
          htmlFor="notes"
          className="block text-sm font-medium text-gray-700"
        >
          Notes
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          value={formData.notes}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
      >
        {loading ? "Kayıt ediliyor..." : "Kaydet"}
      </button>
    </form>
  );
};

export default ProgressForm;
