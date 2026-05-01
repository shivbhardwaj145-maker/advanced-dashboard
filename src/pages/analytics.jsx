import {
  BarChart,
  Bar,
  XAxis,
  YAxis
} from "recharts";

const data = [
  { month: "Jan", students: 40 },
  { month: "Feb", students: 60 },
  { month: "Mar", students: 90 },
];

function Analytics() {
  return (
    <div className="bg-white p-5 rounded-xl shadow-md">

      <h1 className="text-3xl font-bold mb-6">
        Analytics
      </h1>

      <BarChart width={500} height={300} data={data}>
        <XAxis dataKey="month" />
        <YAxis />
        <Bar dataKey="students" />
      </BarChart>

    </div>
  );
}

export default Analytics;