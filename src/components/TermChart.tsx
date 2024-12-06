'useclient'

import { Line } from "react-chartjs-2";
import 'chart.js/auto';

const TermChart = ({ data }: { data: { date: string; count: number }[] }) => {
  const chartData = {
    labels: data.map(item => item.date),
    datasets: [
      {
        data: data.map(item => item.count),
        borderColor: 'rgba(75, 192, 192, 1)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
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
    },
    scales: {
      x: {
        display: true,
      },
      y: {
        display: true,
        min: 0,
      },
    },
  };

  return <Line data={chartData} options={options}/>
}

export default TermChart