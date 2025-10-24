import React from 'react';
import { Card } from 'antd';
import { 
  RobotOutlined, 
  DatabaseOutlined, 
  UserDeleteOutlined, 
  DollarOutlined,
  TeamOutlined,
  HeartOutlined
} from '@ant-design/icons';
import { motion } from 'framer-motion';


const MetricCards = ({ summary }) => {
  if (!summary) return null;
  const note = summary?.meta?.fallback && summary.meta.fallback !== 'country+industry+year'
    ? `Showing ${summary.meta.fallback} aggregate (no exact match)`
    : null;

  const metrics = [
    {
      title: 'AI Adoption Rate',
      value: summary.ai_adoption?.mean ?? null,
      suffix: '%',
      icon: <RobotOutlined />,
      color: '#1890ff',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      description: 'Average AI adoption across all sectors'
    },
    {
      title: 'Content Volume',
      value: summary.content_volume?.mean ?? null,
      suffix: ' TBs',
      icon: <DatabaseOutlined />,
      color: '#52c41a',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      description: 'Average AI-generated content per year'
    },
    {
      title: 'Job Displacement',
      value: summary.job_loss?.mean ?? null,
      suffix: '%',
      icon: <UserDeleteOutlined />,
      color: '#fa541c',
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      description: 'Average job loss due to AI'
    },
    {
      title: 'Revenue Increase',
      value: summary.revenue_increase?.mean ?? null,
      suffix: '%',
      icon: <DollarOutlined />,
      color: '#722ed1',
      gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
      description: 'Average revenue increase from AI'
    },
    {
      title: 'Human-AI Collaboration',
      value: summary.collaboration_rate?.mean ?? null,
      suffix: '%',
      icon: <TeamOutlined />,
      color: '#13c2c2',
      gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      description: 'Average collaboration rate'
    },
    {
      title: 'Consumer Trust',
      value: summary.consumer_trust?.mean ?? null,
      suffix: '%',
      icon: <HeartOutlined />,
      color: '#eb2f96',
      gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
      description: 'Average consumer trust in AI'
    }
  ];

  return (
    <div className="metric-grid">
      {metrics.map((metric, index) => (
        <motion.div
          key={metric.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
        >
          <Card
            className="metric-card"
            style={{
              background: metric.gradient,
              color: 'white',
              border: 'none',
              height: '100%'
            }}
            styles={{ body: { padding: 24 } }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
              <div>
                <div style={{ 
                  fontSize: 14, 
                  fontWeight: 500, 
                  color: 'rgba(255, 255, 255, 0.8)',
                  marginBottom: 4
                }}>
                  {metric.title}
                </div>
                {metric.value === null ? (
                  <div style={{ fontSize: 16, fontWeight: 600, color: 'rgba(255,255,255,0.85)' }}>
                    No data
                  </div>
                ) : (
                  <div style={{ 
                    fontSize: 28, 
                    fontWeight: 700, 
                    color: 'white',
                    lineHeight: 1
                  }}>
                    {metric.value.toFixed(1)}{metric.suffix}
                  </div>
                )}
              </div>
              <div style={{ 
                fontSize: 32, 
                color: 'rgba(255, 255, 255, 0.6)',
                display: 'flex',
                alignItems: 'center'
              }}>
                {metric.icon}
              </div>
            </div>
            <div style={{ 
              fontSize: 12, 
              color: 'rgba(255, 255, 255, 0.7)',
              lineHeight: 1.4
            }}>
              {metric.description}
            </div>
          </Card>
        </motion.div>
      ))}
      {note && (
        <div style={{ gridColumn: '1 / -1', color: '#8c8c8c', fontSize: 12, marginTop: -8 }}>
          {note}
        </div>
      )}
    </div>
  );
};

export default MetricCards;
