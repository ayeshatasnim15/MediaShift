import React, { useState, useEffect } from 'react';
import { Spin, Alert } from 'antd';
import axios from 'axios';

const CorrelationHeatmap = () => {
  const [correlationData, setCorrelationData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000';

  useEffect(() => {
    const fetchCorrelations = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_BASE}/api/analytics/correlations`);
        setCorrelationData(response.data.correlations);
      } catch (err) {
        setError('Failed to load correlation data');
        console.error('Error fetching correlations:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCorrelations();
  }, [API_BASE]);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' }}>
        <Spin size="large" />
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' }}>
        <Alert message="Error" description={error} type="error" showIcon />
      </div>
    );
  }

  if (!correlationData) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#8c8c8c' }}>
        No correlation data available
      </div>
    );
  }

  // Prepare data for heatmap
  const metrics = [
    'AI Adoption Rate (%)',
    'AI-Generated Content Volume (TBs per year)',
    'Job Loss Due to AI (%)',
    'Revenue Increase Due to AI (%)',
    'Human-AI Collaboration Rate (%)',
    'Consumer Trust in AI (%)',
    'Market Share of AI Companies (%)'
  ];

  const getColor = (value) => {
    const absValue = Math.abs(value);
    if (absValue >= 0.8) return '#ff4d4f'; // Strong correlation
    if (absValue >= 0.6) return '#ff7a45'; // Moderate-strong correlation
    if (absValue >= 0.4) return '#ffa940'; // Moderate correlation
    if (absValue >= 0.2) return '#ffec3d'; // Weak correlation
    return '#f0f0f0'; // Very weak or no correlation
  };

  const getTextColor = (value) => {
    const absValue = Math.abs(value);
    return absValue >= 0.4 ? 'white' : '#333';
  };

  return (
    <div style={{ width: '100%', height: '400px', overflow: 'auto' }}>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: `80px repeat(${metrics.length}, 1fr)`,
        gap: '2px',
        minWidth: '600px'
      }}>
        {/* Empty corner cell */}
        <div style={{ 
          background: '#fafafa', 
          border: '1px solid #d9d9d9',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '12px',
          fontWeight: 'bold',
          color: '#666'
        }}>
          Metrics
        </div>
        
        {/* Column headers */}
        {metrics.map(metric => (
          <div 
            key={metric}
            style={{ 
              background: '#fafafa', 
              border: '1px solid #d9d9d9',
              padding: '8px 4px',
              fontSize: '10px',
              fontWeight: 'bold',
              color: '#666',
              textAlign: 'center',
              transform: 'rotate(-45deg)',
              transformOrigin: 'center',
              whiteSpace: 'nowrap',
              overflow: 'hidden'
            }}
            title={metric}
          >
            {metric.split(' ')[0]}
          </div>
        ))}
        
        {/* Data rows */}
        {metrics.map((rowMetric, rowIndex) => (
          <React.Fragment key={rowMetric}>
            {/* Row header */}
            <div 
              style={{ 
                background: '#fafafa', 
                border: '1px solid #d9d9d9',
                padding: '8px 4px',
                fontSize: '10px',
                fontWeight: 'bold',
                color: '#666',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              title={rowMetric}
            >
              {rowMetric.split(' ')[0]}
            </div>
            
            {/* Correlation values */}
            {metrics.map((colMetric, colIndex) => {
              const value = correlationData[rowMetric]?.[colMetric] || 0;
              const displayValue = typeof value === 'number' ? value.toFixed(2) : '0.00';
              
              return (
                <div
                  key={`${rowIndex}-${colIndex}`}
                  style={{
                    background: getColor(value),
                    color: getTextColor(value),
                    border: '1px solid #d9d9d9',
                    padding: '8px 4px',
                    fontSize: '11px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '32px'
                  }}
                  title={`${rowMetric} vs ${colMetric}: ${displayValue}`}
                >
                  {rowIndex === colIndex ? '1.00' : displayValue}
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
      
      {/* Legend */}
      <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
        <div style={{ fontSize: '12px', color: '#666' }}>Correlation Strength:</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <div style={{ width: '16px', height: '16px', background: '#f0f0f0', border: '1px solid #d9d9d9' }}></div>
          <span style={{ fontSize: '11px' }}>0.0-0.2</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <div style={{ width: '16px', height: '16px', background: '#ffec3d', border: '1px solid #d9d9d9' }}></div>
          <span style={{ fontSize: '11px' }}>0.2-0.4</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <div style={{ width: '16px', height: '16px', background: '#ffa940', border: '1px solid #d9d9d9' }}></div>
          <span style={{ fontSize: '11px' }}>0.4-0.6</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <div style={{ width: '16px', height: '16px', background: '#ff7a45', border: '1px solid #d9d9d9' }}></div>
          <span style={{ fontSize: '11px' }}>0.6-0.8</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <div style={{ width: '16px', height: '16px', background: '#ff4d4f', border: '1px solid #d9d9d9' }}></div>
          <span style={{ fontSize: '11px' }}>0.8-1.0</span>
        </div>
      </div>
    </div>
  );
};

export default CorrelationHeatmap;
