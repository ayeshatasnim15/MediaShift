import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const getValue = (row, keys) => {
  for (const k of keys) {
    if (row && Object.prototype.hasOwnProperty.call(row, k) && row[k] != null) return row[k];
  }
  return null;
};

const IndustryChart = ({ data }) => {
  if (!data || data.length === 0) {
    return <div style={{ textAlign: 'center', padding: '40px', color: '#8c8c8c' }}>No data available</div>;
  }

  // Prepare data for the pie chart
  const chartData = data.map(item => ({
    name: item.Industry,
    value: (() => {
      const v = getValue(item, ['AI Adoption Rate (%)_mean', 'AI_Adoption_Rate___mean']);
      return v == null ? 0 : parseFloat(v);
    })(),
    count: getValue(item, ['AI Adoption Rate (%)_count', 'AI_Adoption_Rate___count']) || 0
  })).sort((a, b) => b.value - a.value);

  const colors = [
    '#1890ff', '#52c41a', '#fa541c', '#722ed1', 
    '#13c2c2', '#eb2f96', '#fa8c16', '#2f54eb', 
    '#52c41a', '#faad14', '#f5222d', '#a0d911'
  ];

  return (
    <div style={{ width: '100%', height: '400px', padding: '10px' }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="45%"
            labelLine={false}
            label={({ name, percent }) => {
              if (percent < 0.08) return null;
              return `${name}: ${(percent * 100).toFixed(1)}%`;
            }}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip 
            formatter={(value, name, props) => [
              `${value.toFixed(1)}%`, 
              'AI Adoption Rate'
            ]}
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #d9d9d9',
              borderRadius: '6px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              fontSize: '12px'
            }}
          />
          <Legend 
            verticalAlign="bottom" 
            height={50}
            wrapperStyle={{ fontSize: '11px', paddingTop: '5px' }}
            iconSize={8}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default IndustryChart;
