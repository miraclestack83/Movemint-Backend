'use client'
import React, { useState } from 'react';
import { Box, Select, MenuItem } from '@mui/material';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
);

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dataByMonth = {
  Jan: [15, 27, 65, 45, 587, 65, 75],
  Feb: [30, 40, 50, 60, 70, 80, 90],
  Mar: [10, 20, 30, 40, 50, 60, 70],
  Apr: [50, 60, 70, 80, 90, 100, 110],
  May: [20, 30, 40, 50, 60, 70, 80],
  Jun: [40, 50, 60, 70, 80, 90, 100],
  Jul: [10, 20, 30, 40, 50, 60, 70],
  Aug: [60, 70, 80, 90, 100, 110, 120],
  Sep: [30, 40, 50, 60, 70, 80, 90],
  Oct: [20, 30, 40, 50, 60, 70, 80],
  Nov: [40, 50, 60, 70, 80, 90, 100],
  Dec: [10, 20, 30, 40, 50, 60, 70],
};

const SalesOverviewChart = () => {
  const [selectedMonth, setSelectedMonth] = useState('Jan');
  const [lineData, setLineData] = useState({
    labels: [
      '5k', '10k', '15k', '20k', '25k',
      '30k', '35k', '40k', '45k', '50k',
      '55k', '60k'
    ],
    datasets: [
      {
        label: 'Cumulative Sales',
        data: dataByMonth[selectedMonth],
        borderColor: 'rgba(67, 121, 238, 1)',
        fill: true ,
      },
    ],
  });

  const handleMonthChange = (event) => {
    setSelectedMonth(event.target.value);
    setLineData({
      datasets: [
        {
          label: 'Cumulative Sales',
          data: dataByMonth[event.target.value],
          borderColor: 'rgba(153, 102, 255, 1)',
          fill: false,
        },
      ],
    });
  };

  const chartOptions = {
    responsive: true,
  plugins: {
    title: {
      display: true,
      text: `Sales Overview - ${selectedMonth}`,
      position: 'top',
      align: 'start',
      fontSize: 35,
    },
    
  },
    scales: {
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 1)', // change x-axis grid line color to white
        },
      },
        x: {
          grid: {
            display: false,
          },
          y: {
            ticks: {
              callback: function(value) {
                return `${(value / 100).toFixed(0)}%`;
              },
            },
          },
        },

    },
  };

  return (
    
    <Box sx={{ bgcolor: 'grey.900', padding: 4, borderRadius: 2 }}>
    
      <Line data={lineData} options={chartOptions} />
    </Box>
  );
};

export default SalesOverviewChart;