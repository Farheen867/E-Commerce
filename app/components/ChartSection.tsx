"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const salesData = [
  { month: "Jan", sales: 400 },
  { month: "Feb", sales: 700 },
  { month: "Mar", sales: 500 },
  { month: "Apr", sales: 900 },
  { month: "May", sales: 1200 },
  { month: "Jun", sales: 1000 },
];

const pieData = [
  { name: "Shoes", value: 400 },
  { name: "Electronics", value: 300 },
  { name: "Fashion", value: 300 },
  { name: "Accessories", value: 200 },
];

const COLORS = [
  "#ef476f",
  "#118ab2",
  "#06d6a0",
  "#ffd166",
];

export default function ChartSection() {
  return (
    <section className="chartSection">
      <h1 className="chartHeading">
        Analytics Dashboard
      </h1>

      <div className="chartsGrid">
        {/* Bar Chart */}
        <div className="chartCard">
          <h2>Monthly Sales</h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <BarChart data={salesData}>
              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="sales"
                fill="#ef476f"
                radius={[10, 10, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Line Chart */}
        <div className="chartCard">
          <h2>Revenue Growth</h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <LineChart data={salesData}>
              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="sales"
                stroke="#118ab2"
                strokeWidth={4}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="chartCard">
          <h2>Product Categories</h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                outerRadius={100}
                label
              >
                {pieData.map(
                  (_, index) => (
                    <Cell
                      key={index}
                      fill={
                        COLORS[index]
                      }
                    />
                  )
                )}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}