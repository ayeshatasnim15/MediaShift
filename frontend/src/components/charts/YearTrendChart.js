import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const getValue = (row, key) => (row && row[key] != null ? parseFloat(row[key]) : 0);

const YearTrendChart = ({ data }) => {
  if (!data || data.length === 0) {
    return <div style={{ textAlign: 'center', padding: '40px', color: '#8c8c8c' }}>No data available</div>;
  }

  // Prepare data for the line chart
  const chartData = data.map(item => ({
    year: item.Year,
    adoption: getValue(item, 'AI Adoption Rate (%)'),
    jobLoss: getValue(item, 'Job Loss Due to AI (%)'),
    revenueIncrease: getValue(item, 'Revenue Increase Due to AI (%)'),
    collaboration: getValue(item, 'Human-AI Collaboration Rate (%)'),
    trust: getValue(item, 'Consumer Trust in AI (%)')
  })).sort((a, b) => a.year - b.year);

  return (
    <div style={{ width: '100%', height: '340px', overflow: 'hidden' }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={chartData}
          margin={{
            top: 42,
            right: 20,
            left: 15,
            bottom: 25,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis 
            dataKey="year" 
            tick={{ fontSize: 10, fill: '#666' }}
            height={20}
          />
          <YAxis 
            tick={{ fontSize: 10, fill: '#666' }}
            width={40}
            domain={[0, 'auto']}
            label={{ value: 'Percentage (%)', angle: -90, position: 'insideLeft', style: { fontSize: 10, textAnchor: 'middle' } }}
          />
          <Tooltip 
            formatter={(value, name) => [`${value.toFixed(1)}%`, name]}
            labelFormatter={(label) => `Year: ${label}`}
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #d9d9d9',
              borderRadius: '6px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              fontSize: '10px'
            }}
          />
          <Legend 
            verticalAlign="top" 
            height={32}
            wrapperStyle={{ fontSize: '9px', paddingBottom: '3px', lineHeight: '1.2' }}
            iconSize={6}
          />
          <Line 
            type="monotone" 
            dataKey="adoption" 
            stroke="#1890ff" 
            strokeWidth={2}
            name="AI Adoption Rate"
            dot={{ fill: '#1890ff', strokeWidth: 1, r: 3 }}
            activeDot={{ r: 5 }}
          />
          <Line 
            type="monotone" 
            dataKey="jobLoss" 
            stroke="#fa541c" 
            strokeWidth={2}
            name="Job Loss"
            dot={{ fill: '#fa541c', strokeWidth: 1, r: 3 }}
            activeDot={{ r: 5 }}
          />
          <Line 
            type="monotone" 
            dataKey="revenueIncrease" 
            stroke="#52c41a" 
            strokeWidth={2}
            name="Revenue Increase"
            dot={{ fill: '#52c41a', strokeWidth: 1, r: 3 }}
            activeDot={{ r: 5 }}
          />
          <Line 
            type="monotone" 
            dataKey="collaboration" 
            stroke="#722ed1" 
            strokeWidth={2}
            name="Human-AI Collaboration"
            dot={{ fill: '#722ed1', strokeWidth: 1, r: 3 }}
            activeDot={{ r: 5 }}
          />
          <Line 
            type="monotone" 
            dataKey="trust" 
            stroke="#13c2c2" 
            strokeWidth={2}
            name="Consumer Trust"
            dot={{ fill: '#13c2c2', strokeWidth: 1, r: 3 }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default YearTrendChart;
