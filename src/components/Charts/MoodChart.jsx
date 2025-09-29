// components/Charts/MoodChart.js
import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

const MoodChart = () => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (chartRef && chartRef.current) {
      // This would be replaced with actual data from your backend
      const mockData = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
          {
            label: 'Mood Level',
            data: [3, 4, 3, 5, 4, 2, 4],
            borderColor: '#6c63ff',
            backgroundColor: 'rgba(108, 99, 255, 0.1)',
            tension: 0.4,
            fill: true
          }
        ]
      };

      if (chartInstance.current) {
        chartInstance.current.destroy();
      }

      chartInstance.current = new Chart(chartRef.current, {
        type: 'line',
        data: mockData,
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: false,
              min: 1,
              max: 5,
              ticks: {
                stepSize: 1,
                callback: function(value) {
                  const emojis = ['', '😢', '😔', '😐', '🙂', '😄'];
                  return emojis[value];
                }
              }
            }
          },
          plugins: {
            legend: {
              display: false
            },
            tooltip: {
              callbacks: {
                label: function(context) {
                  const moods = ['', 'Sad', 'Down', 'Neutral', 'Good', 'Great'];
                  return `Mood: ${moods[context.raw]}`;
                }
              }
            }
          }
        }
      });
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, []);

  return (
    <div className="mood-chart">
      <canvas ref={chartRef}></canvas>
    </div>
  );
};

export default MoodChart;