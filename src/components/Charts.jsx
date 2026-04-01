import {
  PieChart,
  Pie,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis
} from "recharts";

export default function Charts({ transactions }) {

  // FIXED: correct format for pie chart
  const categoryMap = {};
  transactions
    .filter(t => t.type === "expense")
    .forEach(t => {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
    });

  const pieData = Object.keys(categoryMap).map(key => ({
    name: key,
    value: categoryMap[key]
  }));

  return (
    <div className="flex">
      <div className="card">
        <h3>Trend</h3>
        <LineChart width={300} height={200} data={transactions}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line dataKey="amount" />
        </LineChart>
      </div>

      <div className="card">
        <h3>Spending</h3>
        <PieChart width={300} height={200}>
          <Pie data={pieData} dataKey="value" outerRadius={80} />
          <Tooltip />
        </PieChart>
      </div>
    </div>
  );
}