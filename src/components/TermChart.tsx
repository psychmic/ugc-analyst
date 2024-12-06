'useclient'

import { Line } from "react-chartjs-2";
import 'chart.js/auto';

const TermChart = ({ data }: { data: { date: string; count: number }[] }) => {
  const chartData = {
    labels: data.map(item => item.date),
    datasets: [
      {
        label: 'Number of items matching search',
        data: data.map(item => item.count),
        borderColor: 'rgba(75, 192, 192, 1)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        fill: true,
      },
    ],
  };

  return <Line data={chartData} />
}

export default TermChart