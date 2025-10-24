import React, { useState, useEffect } from 'react';
import { Spin, Alert, Button, Space, Typography } from 'antd';
import { 
  BarChartOutlined, 
  LineChartOutlined, 
  PieChartOutlined, 
  RobotOutlined
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import FilterSection from './FilterSection';
import MetricCards from './MetricCards';
import ChartsSection from './ChartsSection';
import DataTable from './DataTable';
import AnalyticsSummary from './AnalyticsSummary';
import TopPerformers from './TopPerformers';
import './Dashboard.css';

const { Title, Text } = Typography;

const Dashboard = () => {
  const queryClient = useQueryClient();
  const [filters, setFilters] = useState({
    country: null,
    industry: null,
    year: null
  });

  const [activeTab, setActiveTab] = useState('overview');

  // API base URL
  const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000';

  // Live updates via SSE: invalidate queries when dataset changes
  useEffect(() => {
    let es;
    try {
      es = new EventSource(`${API_BASE}/api/events?watch=dataset`);
      es.addEventListener('dataset_updated', () => {
        queryClient.invalidateQueries({ queryKey: ['datasetInfo'] });
        queryClient.invalidateQueries({ queryKey: ['analyticsSummary'] });
        queryClient.invalidateQueries({ queryKey: ['filteredData'] });
        queryClient.invalidateQueries({ queryKey: ['countryAnalytics'] });
        queryClient.invalidateQueries({ queryKey: ['industryAnalytics'] });
        queryClient.invalidateQueries({ queryKey: ['yearAnalytics'] });
        queryClient.invalidateQueries({ queryKey: ['topPerformers'] });
      });
      es.onerror = () => {
        // Suppress console spam when backend is down
        if (es) es.close();
      };
    } catch (e) {
      // no-op if EventSource not supported
    }
    return () => {
      if (es) es.close();
    };
  }, [API_BASE, queryClient]);

  // Fetch dataset info
  const { data: datasetInfo, isLoading: infoLoading } = useQuery(
    ['datasetInfo'],
    () => axios.get(`${API_BASE}/api/dataset/info`).then(res => res.data),
    { staleTime: 5 * 60 * 1000 }
  );

  // Fetch analytics summary
  const { data: summary, isLoading: summaryLoading } = useQuery(
    ['analyticsSummary', filters],
    () => {
      const params = new URLSearchParams();
      if (filters.country) params.append('country', filters.country);
      if (filters.industry) params.append('industry', filters.industry);
      if (filters.year) params.append('year', filters.year);
      // strict mode: don't fallback silently
      params.append('fallback', 'false');
      return axios.get(`${API_BASE}/api/analytics/summary?${params.toString()}`).then(res => res.data);
    },
    { staleTime: 2 * 60 * 1000 }
  );

  // Fetch filtered data
  const { data: filteredData, isLoading: dataLoading } = useQuery(
    ['filteredData', filters],
    () => {
      const params = new URLSearchParams();
      if (filters.country) params.append('country', filters.country);
      if (filters.industry) params.append('industry', filters.industry);
      if (filters.year) params.append('year', filters.year);
      
      return axios.get(`${API_BASE}/api/dataset?${params.toString()}`).then(res => res.data);
    },
    { staleTime: 2 * 60 * 1000 }
  );

  // Fetch country analytics
  const { data: countryAnalytics } = useQuery(
    ['countryAnalytics', filters],
    () => {
      const params = new URLSearchParams();
      if (filters.country) params.append('country', filters.country);
      if (filters.industry) params.append('industry', filters.industry);
      if (filters.year) params.append('year', filters.year);
      return axios.get(`${API_BASE}/api/analytics/by-country?${params.toString()}`).then(res => res.data);
    },
    { staleTime: 2 * 60 * 1000 }
  );

  // Fetch industry analytics
  const { data: industryAnalytics } = useQuery(
    ['industryAnalytics', filters],
    () => {
      const params = new URLSearchParams();
      if (filters.country) params.append('country', filters.country);
      if (filters.industry) params.append('industry', filters.industry);
      if (filters.year) params.append('year', filters.year);
      return axios.get(`${API_BASE}/api/analytics/by-industry?${params.toString()}`).then(res => res.data);
    },
    { staleTime: 2 * 60 * 1000 }
  );

  // Fetch year analytics
  const { data: yearAnalytics } = useQuery(
    ['yearAnalytics', filters],
    () => {
      const params = new URLSearchParams();
      if (filters.country) params.append('country', filters.country);
      if (filters.industry) params.append('industry', filters.industry);
      if (filters.year) params.append('year', filters.year);
      return axios.get(`${API_BASE}/api/analytics/by-year?${params.toString()}`).then(res => res.data);
    },
    { staleTime: 2 * 60 * 1000 }
  );

  // Fetch top performers
  const { data: topPerformers } = useQuery(
    ['topPerformers', filters],
    () => {
      const params = new URLSearchParams();
      if (filters.country) params.append('country', filters.country);
      if (filters.industry) params.append('industry', filters.industry);
      if (filters.year) params.append('year', filters.year);
      return axios.get(`${API_BASE}/api/analytics/top-performers?${params.toString()}`).then(res => res.data);
    },
    { staleTime: 2 * 60 * 1000 }
  );

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  if (infoLoading || summaryLoading) {
    return (
      <div className="loading-container">
        <Spin size="large" />
      </div>
    );
  }

  if (!datasetInfo || !summary) {
    return (
      <div className="error-container">
        <Alert
          message="Error Loading Data"
          description="Unable to load dataset information. Please check your connection and try again."
          type="error"
          showIcon
        />
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="dashboard-header"
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <Title level={1} className="dashboard-title">
              <RobotOutlined style={{ marginRight: 12, color: '#1890ff' }} />
              MediaShift
            </Title>
            <Text className="dashboard-subtitle">
              Global AI Content Impact Analytics & Insights
            </Text>
          </div>
          <Space>
            <Button 
              type={activeTab === 'overview' ? 'primary' : 'default'}
              icon={<BarChartOutlined />}
              onClick={() => handleTabChange('overview')}
            >
              Overview
            </Button>
            <Button 
              type={activeTab === 'analytics' ? 'primary' : 'default'}
              icon={<LineChartOutlined />}
              onClick={() => handleTabChange('analytics')}
            >
              Analytics
            </Button>
            <Button 
              type={activeTab === 'data' ? 'primary' : 'default'}
              icon={<PieChartOutlined />}
              onClick={() => handleTabChange('data')}
            >
              Data Explorer
            </Button>
          </Space>
        </div>
      </motion.div>

      {/* Filter Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <FilterSection
          datasetInfo={datasetInfo}
          filters={filters}
          onFilterChange={handleFilterChange}
        />
      </motion.div>

      {/* Content based on active tab */}
      {activeTab === 'overview' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Key Metrics */}
          <MetricCards summary={summary} />

          {/* Top Performers */}
          <TopPerformers data={topPerformers} />

          {/* Charts Section */}
          <ChartsSection
            countryData={countryAnalytics?.data}
            industryData={industryAnalytics?.data}
            yearData={yearAnalytics?.data}
            loading={dataLoading}
          />
        </motion.div>
      )}

      {activeTab === 'analytics' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <AnalyticsSummary
            summary={summary}
            countryData={countryAnalytics?.data}
            industryData={industryAnalytics?.data}
            yearData={yearAnalytics?.data}
          />
        </motion.div>
      )}

      {activeTab === 'data' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <DataTable
            data={filteredData?.data}
            loading={dataLoading}
            total={filteredData?.total}
          />
        </motion.div>
      )}
    </div>
  );
};

export default Dashboard;
