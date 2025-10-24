import React from 'react';
import { Card, Row, Col, Typography, Avatar } from 'antd';
import { 
  TrophyOutlined, 
  RiseOutlined, 
  DollarOutlined, 
  TeamOutlined, 
  HeartOutlined,
  CrownOutlined,
  StarOutlined
} from '@ant-design/icons';
import { motion } from 'framer-motion';

const { Title, Text } = Typography;

const TopPerformers = ({ data }) => {
  if (!data) return null;

  const { top_countries, top_industries } = data;

  const performerCards = [
    {
      title: 'Highest AI Adoption',
      icon: <RiseOutlined style={{ color: '#1890ff' }} />,
      data: top_countries?.highest_adoption,
      metric: 'AI Adoption Rate',
      color: '#1890ff',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      title: 'Highest Revenue Impact',
      icon: <DollarOutlined style={{ color: '#52c41a' }} />,
      data: top_countries?.highest_revenue,
      metric: 'Revenue Increase',
      color: '#52c41a',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      title: 'Best Collaboration',
      icon: <TeamOutlined style={{ color: '#722ed1' }} />,
      data: top_countries?.highest_collaboration,
      metric: 'Human-AI Collaboration',
      color: '#722ed1',
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    },
    {
      title: 'Highest Trust',
      icon: <HeartOutlined style={{ color: '#13c2c2' }} />,
      data: top_countries?.highest_trust,
      metric: 'Consumer Trust',
      color: '#13c2c2',
      gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
    }
  ];

  const industryPerformers = [
    {
      title: 'Top Industry - AI Adoption',
      industry: top_industries?.highest_adoption,
      icon: <CrownOutlined style={{ color: '#1890ff' }} />,
      color: '#1890ff'
    },
    {
      title: 'Top Industry - Revenue',
      industry: top_industries?.highest_revenue,
      icon: <StarOutlined style={{ color: '#52c41a' }} />,
      color: '#52c41a'
    },
    {
      title: 'Top Industry - Collaboration',
      industry: top_industries?.highest_collaboration,
      icon: <TeamOutlined style={{ color: '#722ed1' }} />,
      color: '#722ed1'
    },
    {
      title: 'Top Industry - Trust',
      industry: top_industries?.highest_trust,
      icon: <HeartOutlined style={{ color: '#13c2c2' }} />,
      color: '#13c2c2'
    }
  ];

  return (
    <div className="top-performers">
      <Title level={3} className="section-title">
        <TrophyOutlined />
        Top Performers
      </Title>
      
      <Row gutter={[24, 24]}>
        <Col xs={24} lg={16}>
          <Title level={4} style={{ marginBottom: 16, color: '#262626' }}>
            Country Leaders
          </Title>
          <Row gutter={[16, 16]}>
            {performerCards.map((performer, index) => (
              <Col xs={24} sm={12} key={performer.title}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card
                    style={{
                      background: performer.gradient,
                      color: 'white',
                      border: 'none',
                      height: '100%'
                    }}
                    styles={{ body: { padding: 20 } }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: 12 }}>
                      <Avatar 
                        style={{ 
                          backgroundColor: 'rgba(255, 255, 255, 0.2)', 
                          marginRight: 12 
                        }}
                        icon={performer.icon}
                      />
                      <div>
                        <Text style={{ 
                          color: 'rgba(255, 255, 255, 0.9)', 
                          fontSize: '14px',
                          fontWeight: '500'
                        }}>
                          {performer.title}
                        </Text>
                      </div>
                    </div>
                    
                    {performer.data && (
                      <div>
                        <div style={{ 
                          fontSize: '24px', 
                          fontWeight: 'bold', 
                          color: 'white',
                          marginBottom: 4
                        }}>
                          {performer.data.Country}
                        </div>
                        <div style={{ 
                          fontSize: '16px', 
                          color: 'rgba(255, 255, 255, 0.8)',
                          marginBottom: 8
                        }}>
                          {performer.data.Industry} • {performer.data.Year}
                        </div>
                        <div style={{ 
                          fontSize: '20px', 
                          fontWeight: 'bold', 
                          color: 'white'
                        }}>
                          {performer.data[performer.metric + ' (%)']?.toFixed(1)}%
                        </div>
                        <div style={{ 
                          fontSize: '12px', 
                          color: 'rgba(255, 255, 255, 0.7)',
                          marginTop: 4
                        }}>
                          {performer.metric}
                        </div>
                      </div>
                    )}
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </Col>
        
        <Col xs={24} lg={8}>
          <Title level={4} style={{ marginBottom: 16, color: '#262626' }}>
            Industry Leaders
          </Title>
          <div className="performer-grid">
            {industryPerformers.map((performer, index) => (
              <motion.div
                key={performer.title}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card 
                  size="small"
                  className="performer-card"
                  style={{ marginBottom: 12 }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                    <div style={{ 
                      color: performer.color, 
                      marginRight: 8,
                      fontSize: '16px'
                    }}>
                      {performer.icon}
                    </div>
                    <Text strong style={{ fontSize: '12px', color: '#262626' }}>
                      {performer.title}
                    </Text>
                  </div>
                  <div className="performer-value" style={{ color: performer.color }}>
                    {performer.industry || 'N/A'}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default TopPerformers;
