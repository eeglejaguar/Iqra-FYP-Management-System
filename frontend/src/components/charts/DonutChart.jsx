"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

// Theme blues, darkest = furthest along (e.g. Completed), lightest = not started.
// Checked for colour-blind separation; the light cyan is low-contrast on white,
// so every slice is also named with its count in the legend.
export const DONUT_COLORS = ["#013464", "#0096BF", "#8FDCF0"];

const DonutTooltip = ({ active, payload, total }) => {
  if (!active || !payload?.length) return null;
  const { name, value } = payload[0].payload;
  const pct = total ? Math.round((value / total) * 100) : 0;
  return (
    <div className="donut-tooltip">
      <span className="donut-tooltip-name">{name}</span>
      <span className="donut-tooltip-value">
        {value} <small>({pct}%)</small>
      </span>
    </div>
  );
};

/**
 * data: [{ name, value }]  (max 3 slices, ordered done -> not started)
 * center: { value, label } shown in the hole; defaults to the total.
 */
const DonutChart = ({ title, data, center }) => {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  const centerValue = center?.value ?? total;
  const centerLabel = center?.label ?? "Total";

  return (
    <div className="chart-card donut-card">
      <h4 className="chart-title">{title}</h4>

      <div className="donut-body">
        <div className="donut-wrap">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius="64%"
                outerRadius="92%"
                startAngle={90}
                endAngle={-270}
                stroke="#ffffff"
                strokeWidth={2}
                cornerRadius={4}
                isAnimationActive
              >
                {data.map((d, i) => (
                  <Cell key={d.name} fill={DONUT_COLORS[i % DONUT_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                content={<DonutTooltip total={total} />}
                cursor={false}
                wrapperStyle={{ zIndex: 5 }}
              />
            </PieChart>
          </ResponsiveContainer>

          <div className="donut-center" aria-hidden="true">
            <span className="donut-center-value">{centerValue}</span>
            <span className="donut-center-label">{centerLabel}</span>
          </div>
        </div>

        <ul className="donut-legend">
          {data.map((d, i) => (
            <li key={d.name}>
              <span
                className="donut-swatch"
                style={{ background: DONUT_COLORS[i % DONUT_COLORS.length] }}
              />
              <span className="donut-legend-name">{d.name}</span>
              <span className="donut-legend-value">{d.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default DonutChart;
