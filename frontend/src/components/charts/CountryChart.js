import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const getValue = (row, keys) => {
  for (const k of keys) {
    if (row && Object.prototype.hasOwnProperty.call(row, k) && row[k] != null) return row[k];
  }
  return null;
};

const CountryChart = ({ data }) => {
  if (!data || data.length === 0) {
    return <div style={{ textAlign: 'center', padding: '40px', color: '#8c8c8c' }}>No data available</div>;
  }

  // Prepare data for the chart
  const chartData = data.map(item => {
    const adoption = getValue(item, ['AI Adoption Rate (%)_mean', 'AI_Adoption_Rate___mean']);
    return {
      country: item.Country,
      adoption: adoption == null ? 0 : parseFloat(adoption)
    };
  }).sort((a, b) => b.adoption - a.adoption);

  const colors = ['#1890ff', '#52c41a', '#fa541c', '#722ed1', '#13c2c2', '#eb2f96', '#fa8c16', '#2f54eb', '#52c41a', '#faad14'];

  return (
    <div style={{ width: '100%', height: '400px', padding: '10px' }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{
            top: 10,
            right: 20,
            left: 10,
            bottom: 80,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis 
            dataKey="country" 
            tick={{ fontSize: 10, fill: '#666' }}
            angle={-45}
            textAnchor="end"
            height={70}
            interval={0}
          />
          <YAxis 
            tick={{ fontSize: 11 }}
            label={{ value: 'AI Adoption %', angle: -90, position: 'insideLeft', style: { fontSize: 11 } }}
          />
          <Tooltip 
            formatter={(value) => [`${value.toFixed(1)}%`, 'AI Adoption Rate']}
            labelFormatter={(label) => `Country: ${label}`}
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #d9d9d9',
              borderRadius: '6px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              fontSize: '12px'
            }}
          />
          <Bar dataKey="adoption" name="AI Adoption Rate" radius={[4, 4, 0, 0]}>
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CountryChart;
