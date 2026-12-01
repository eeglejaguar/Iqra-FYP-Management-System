"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const GreenLineChart = ({ title, data, max = 600 }) => {
  return (
    <div className="chart-card">
      <h4 className="chart-title">{title}</h4>

      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={data}>
          <defs>
            {/* LINE STROKE GRADIENT */}
            <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#000000" />
              <stop offset="50%" stopColor="#0096BF" />
              <stop offset="100%" stopColor="#000000" />
            </linearGradient>

            {/* AREA FILL GRADIENT */}
            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0096BF" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#0096BF" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="5 5"
            stroke="rgba(0, 0, 0, 0.35)"
            strokeWidth={1}
          />
          <XAxis
            dataKey="month"
            tick={{ fill: "#555", fontSize: 12 }}
            axisLine={{ stroke: "#777" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#555", fontSize: 12 }}
            axisLine={{ stroke: "#777" }}
            tickLine={false}
            domain={[0, max]}
          />
          <Tooltip />

          {/* GRADIENT LINE */}
          <Line
            type="monotone"
            dataKey="value"
            stroke="url(#lineGradient)"
            strokeWidth={3.5}
            dot={false}
            fill="url(#areaGradient)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default GreenLineChart;
