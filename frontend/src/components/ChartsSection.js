import React from 'react';
import { Card, Row, Col, Typography, Spin } from 'antd';
import { BarChartOutlined, LineChartOutlined, PieChartOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import CountryChart from './charts/CountryChart';
import IndustryChart from './charts/IndustryChart';
import YearTrendChart from './charts/YearTrendChart';
import CorrelationHeatmap from './charts/CorrelationHeatmap';

const { Title } = Typography;

const ChartsSection = ({ countryData, industryData, yearData, loading }) => {
  if (loading) {
    return (
      <Card className="charts-section">
        <div className="loading-container">
          <Spin size="large" />
        </div>
      </Card>
    );
  }

  return (
    <div className="charts-section">
      <Title level={3} className="section-title">
        <BarChartOutlined />
        Data Visualizations
      </Title>
      
      <Row gutter={[24, 24]}>
        <Col xs={24} lg={12}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card 
              title={
                <span>
                  <BarChartOutlined style={{ marginRight: 8, color: '#1890ff' }} />
                  AI Adoption by Country
                </span>
              }
              className="chart-container"
            >
              <CountryChart data={countryData} />
            </Card>
          </motion.div>
        </Col>
        
        <Col xs={24} lg={12}>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card 
              title={
                <span>
                  <PieChartOutlined style={{ marginRight: 8, color: '#52c41a' }} />
                  Industry Distribution
                </span>
              }
              className="chart-container"
            >
              <IndustryChart data={industryData} />
            </Card>
          </motion.div>
        </Col>
        
        <Col xs={24}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card 
              title={
                <span>
                  <LineChartOutlined style={{ marginRight: 8, color: '#fa541c' }} />
                  Year-over-Year Trends
                </span>
              }
              className="chart-container"
              styles={{ body: { padding: '12px', overflow: 'hidden' } }}
            >
              <YearTrendChart data={yearData} />
            </Card>
          </motion.div>
        </Col>
        
        <Col xs={24}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card 
              title={
                <span>
                  <BarChartOutlined style={{ marginRight: 8, color: '#722ed1' }} />
                  Correlation Heatmap
                </span>
              }
              className="chart-container"
            >
              <CorrelationHeatmap />
            </Card>
          </motion.div>
        </Col>
      </Row>
    </div>
  );
};

export default ChartsSection;
