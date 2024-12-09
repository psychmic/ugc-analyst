'use client'

import { Line } from "react-chartjs-2";
import 'chart.js/auto';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const TermChart = ({ data }: { data: { labels: string[], datasets: any[] } }) => {

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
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

  return <Line data={data} options={options}/>
}

export default TermChart