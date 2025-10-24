import React from 'react';
import { Card, Row, Col, Statistic, Typography, Progress, Divider } from 'antd';
import { 
  RiseOutlined, 
  FallOutlined, 
  MinusOutlined,
  BarChartOutlined
} from '@ant-design/icons';
import { motion } from 'framer-motion';

const { Title, Text } = Typography;

const AnalyticsSummary = ({ summary, countryData, industryData, yearData }) => {
  if (!summary) return null;

  const getPerformanceColor = (value, type) => {
    if (type === 'adoption' || type === 'revenue' || type === 'collaboration' || type === 'trust') {
      if (value >= 70) return '#52c41a';
      if (value >= 50) return '#faad14';
      return '#ff4d4f';
    }
    if (type === 'jobLoss') {
      if (value <= 15) return '#52c41a';
      if (value <= 30) return '#faad14';
      return '#ff4d4f';
    }
    return '#1890ff';
  };

  const getPerformanceIcon = (value, type) => {
    if (type === 'adoption' || type === 'revenue' || type === 'collaboration' || type === 'trust') {
      if (value >= 70) return <RiseOutlined style={{ color: '#52c41a' }} />;
      if (value >= 50) return <MinusOutlined style={{ color: '#faad14' }} />;
      return <FallOutlined style={{ color: '#ff4d4f' }} />;
    }
    if (type === 'jobLoss') {
      if (value <= 15) return <RiseOutlined style={{ color: '#52c41a' }} />;
      if (value <= 30) return <MinusOutlined style={{ color: '#faad14' }} />;
      return <FallOutlined style={{ color: '#ff4d4f' }} />;
    }
    return <MinusOutlined style={{ color: '#1890ff' }} />;
  };

  const getPerformanceText = (value, type) => {
    if (type === 'adoption' || type === 'revenue' || type === 'collaboration' || type === 'trust') {
      if (value >= 70) return 'Excellent';
      if (value >= 50) return 'Good';
      return 'Needs Improvement';
    }
    if (type === 'jobLoss') {
      if (value <= 15) return 'Low Impact';
      if (value <= 30) return 'Moderate Impact';
      return 'High Impact';
    }
    return 'Average';
  };

  return (
    <div>
      {/* Key Metrics Overview */}
      <Card style={{ marginBottom: 24 }}>
        <Title level={3} style={{ marginBottom: 24, display: 'flex', alignItems: 'center' }}>
          <BarChartOutlined style={{ marginRight: 8, color: '#1890ff' }} />
          Analytics Summary
        </Title>
        
        <Row gutter={[24, 24]}>
          <Col xs={24} sm={12} md={8} lg={6}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card size="small" style={{ textAlign: 'center' }}>
                <Statistic
                  title="AI Adoption Rate"
                  value={summary.ai_adoption?.mean || 0}
                  precision={1}
                  suffix="%"
                  valueStyle={{ 
                    color: getPerformanceColor(summary.ai_adoption?.mean, 'adoption'),
                    fontSize: '24px',
                    fontWeight: 'bold'
                  }}
                />
                <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {getPerformanceIcon(summary.ai_adoption?.mean, 'adoption')}
                  <Text style={{ marginLeft: 4, fontSize: '12px' }}>
                    {getPerformanceText(summary.ai_adoption?.mean, 'adoption')}
                  </Text>
                </div>
                <Progress 
                  percent={summary.ai_adoption?.mean || 0} 
                  size="small" 
                  strokeColor={getPerformanceColor(summary.ai_adoption?.mean, 'adoption')}
                  style={{ marginTop: 8 }}
                />
              </Card>
            </motion.div>
          </Col>
          
          <Col xs={24} sm={12} md={8} lg={6}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card size="small" style={{ textAlign: 'center' }}>
                <Statistic
                  title="Content Volume"
                  value={summary.content_volume?.mean || 0}
                  precision={1}
                  suffix=" TBs"
                  valueStyle={{ 
                    color: '#1890ff',
                    fontSize: '24px',
                    fontWeight: 'bold'
                  }}
                />
                <div style={{ marginTop: 8, color: '#8c8c8c', fontSize: '12px' }}>
                  Average per year
                </div>
              </Card>
            </motion.div>
          </Col>
          
          <Col xs={24} sm={12} md={8} lg={6}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card size="small" style={{ textAlign: 'center' }}>
                <Statistic
                  title="Job Displacement"
                  value={summary.job_loss?.mean || 0}
                  precision={1}
                  suffix="%"
                  valueStyle={{ 
                    color: getPerformanceColor(summary.job_loss?.mean, 'jobLoss'),
                    fontSize: '24px',
                    fontWeight: 'bold'
                  }}
                />
                <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {getPerformanceIcon(summary.job_loss?.mean, 'jobLoss')}
                  <Text style={{ marginLeft: 4, fontSize: '12px' }}>
                    {getPerformanceText(summary.job_loss?.mean, 'jobLoss')}
                  </Text>
                </div>
                <Progress 
                  percent={summary.job_loss?.mean || 0} 
                  size="small" 
                  strokeColor={getPerformanceColor(summary.job_loss?.mean, 'jobLoss')}
                  style={{ marginTop: 8 }}
                />
              </Card>
            </motion.div>
          </Col>
          
          <Col xs={24} sm={12} md={8} lg={6}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Card size="small" style={{ textAlign: 'center' }}>
                <Statistic
                  title="Revenue Increase"
                  value={summary.revenue_increase?.mean || 0}
                  precision={1}
                  suffix="%"
                  valueStyle={{ 
                    color: getPerformanceColor(summary.revenue_increase?.mean, 'revenue'),
                    fontSize: '24px',
                    fontWeight: 'bold'
                  }}
                />
                <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {getPerformanceIcon(summary.revenue_increase?.mean, 'revenue')}
                  <Text style={{ marginLeft: 4, fontSize: '12px' }}>
                    {getPerformanceText(summary.revenue_increase?.mean, 'revenue')}
                  </Text>
                </div>
                <Progress 
                  percent={summary.revenue_increase?.mean || 0} 
                  size="small" 
                  strokeColor={getPerformanceColor(summary.revenue_increase?.mean, 'revenue')}
                  style={{ marginTop: 8 }}
                />
              </Card>
            </motion.div>
          </Col>
        </Row>
      </Card>

      {/* Detailed Statistics */}
      <Row gutter={[24, 24]}>
        <Col xs={24} lg={12}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card title="Collaboration & Trust Metrics">
              <Row gutter={[16, 16]}>
                <Col span={12}>
                  <Statistic
                    title="Human-AI Collaboration"
                    value={summary.collaboration_rate?.mean || 0}
                    precision={1}
                    suffix="%"
                    valueStyle={{ 
                      color: getPerformanceColor(summary.collaboration_rate?.mean, 'collaboration'),
                      fontSize: '20px'
                    }}
                  />
                  <Progress 
                    percent={summary.collaboration_rate?.mean || 0} 
                    size="small" 
                    strokeColor={getPerformanceColor(summary.collaboration_rate?.mean, 'collaboration')}
                    style={{ marginTop: 8 }}
                  />
                </Col>
                <Col span={12}>
                  <Statistic
                    title="Consumer Trust"
                    value={summary.consumer_trust?.mean || 0}
                    precision={1}
                    suffix="%"
                    valueStyle={{ 
                      color: getPerformanceColor(summary.consumer_trust?.mean, 'trust'),
                      fontSize: '20px'
                    }}
                  />
                  <Progress 
                    percent={summary.consumer_trust?.mean || 0} 
                    size="small" 
                    strokeColor={getPerformanceColor(summary.consumer_trust?.mean, 'trust')}
                    style={{ marginTop: 8 }}
                  />
                </Col>
              </Row>
            </Card>
          </motion.div>
        </Col>
        
        <Col xs={24} lg={12}>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Card title="Statistical Summary">
              <div style={{ marginBottom: 16 }}>
                <Text strong>AI Adoption Rate:</Text>
                <div style={{ marginTop: 4 }}>
                  <Text>Min: {summary.ai_adoption?.min?.toFixed(1)}% | </Text>
                  <Text>Max: {summary.ai_adoption?.max?.toFixed(1)}% | </Text>
                  <Text>Std Dev: {summary.ai_adoption?.std?.toFixed(1)}%</Text>
                </div>
              </div>
              
              <Divider style={{ margin: '12px 0' }} />
              
              <div style={{ marginBottom: 16 }}>
                <Text strong>Content Volume:</Text>
                <div style={{ marginTop: 4 }}>
                  <Text>Min: {summary.content_volume?.min?.toFixed(1)} TBs | </Text>
                  <Text>Max: {summary.content_volume?.max?.toFixed(1)} TBs | </Text>
                  <Text>Std Dev: {summary.content_volume?.std?.toFixed(1)} TBs</Text>
                </div>
              </div>
              
              <Divider style={{ margin: '12px 0' }} />
              
              <div>
                <Text strong>Job Displacement:</Text>
                <div style={{ marginTop: 4 }}>
                  <Text>Min: {summary.job_loss?.min?.toFixed(1)}% | </Text>
                  <Text>Max: {summary.job_loss?.max?.toFixed(1)}% | </Text>
                  <Text>Std Dev: {summary.job_loss?.std?.toFixed(1)}%</Text>
                </div>
              </div>
            </Card>
          </motion.div>
        </Col>
      </Row>
    </div>
  );
};

export default AnalyticsSummary;
