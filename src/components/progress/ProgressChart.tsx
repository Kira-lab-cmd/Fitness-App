import React from 'react';
import { Line } from 'react-chartjs-2';
import { format } from 'date-fns';
import type { UserProgress } from '../../types';

interface ProgressChartProps {
  data: UserProgress[];
  metric: 'weight' | 'bodyFat' | 'muscleMass';
  color: string;
}

const ProgressChart: React.FC<ProgressChartProps> = ({ data, metric, color }) => {
  const sortedData = [...data].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
  const chartData = {
    labels: sortedData.map(d => format(new Date(d.date), 'MMM d')),
    datasets: [
      {
        label: metric.charAt(0).toUpperCase() + metric.slice(1).replace(/([A-Z])/g, ' $1'),
        data: sortedData.map(d => d[metric]),
        borderColor: color,
        backgroundColor: `${color}33`,
        tension: 0.3,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context: any) => `${context.dataset.label}: ${context.parsed.y}${metric === 'weight' ? 'kg' : '%'}`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        ticks: {
          callback: (value: number) => `${value}${metric === 'weight' ? 'kg' : '%'}`,
        },
      },
    },
  };

  return <Line data={chartData} options={options} />;
};

export default ProgressChart;