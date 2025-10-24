import React, { useState, useMemo } from 'react';
import { Table, Card, Input, Button, Space, Tag, Typography, Tooltip } from 'antd';
import { SearchOutlined, DownloadOutlined } from '@ant-design/icons';

const { Title } = Typography;
const { Search } = Input;

const DataTable = ({ data, loading, total }) => {
  const [searchText, setSearchText] = useState('');
  const [filteredData, setFilteredData] = useState(data || []);

  // Update filtered data when data or search text changes
  useMemo(() => {
    if (!data) return;
    
    if (!searchText) {
      setFilteredData(data);
      return;
    }

    const filtered = data.filter(item =>
      Object.values(item).some(value =>
        String(value).toLowerCase().includes(searchText.toLowerCase())
      )
    );
    setFilteredData(filtered);
  }, [data, searchText]);

  const handleSearch = (value) => {
    setSearchText(value);
  };

  const handleExport = () => {
    if (!filteredData || filteredData.length === 0) return;
    
    const csvContent = [
      // Headers
      Object.keys(filteredData[0]).join(','),
      // Data rows
      ...filteredData.map(row => 
        Object.values(row).map(value => 
          typeof value === 'string' && value.includes(',') 
            ? `"${value}"` 
            : value
        ).join(',')
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'ai_impact_data.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const columns = [
    {
      title: 'Country',
      dataIndex: 'Country',
      key: 'Country',
      width: 120,
      sorter: (a, b) => a.Country.localeCompare(b.Country),
      render: (text) => <Tag color="blue">{text}</Tag>
    },
    {
      title: 'Year',
      dataIndex: 'Year',
      key: 'Year',
      width: 80,
      sorter: (a, b) => a.Year - b.Year,
    },
    {
      title: 'Industry',
      dataIndex: 'Industry',
      key: 'Industry',
      width: 120,
      sorter: (a, b) => a.Industry.localeCompare(b.Industry),
      render: (text) => <Tag color="green">{text}</Tag>
    },
    {
      title: 'AI Adoption (%)',
      dataIndex: 'AI Adoption Rate (%)',
      key: 'AI Adoption Rate (%)',
      width: 120,
      sorter: (a, b) => a['AI Adoption Rate (%)'] - b['AI Adoption Rate (%)'],
      render: (value) => (
        <span style={{ 
          color: value > 70 ? '#52c41a' : value > 40 ? '#faad14' : '#ff4d4f',
          fontWeight: 'bold'
        }}>
          {value.toFixed(1)}%
        </span>
      )
    },
    {
      title: 'Content Volume (TBs)',
      dataIndex: 'AI-Generated Content Volume (TBs per year)',
      key: 'AI-Generated Content Volume (TBs per year)',
      width: 140,
      sorter: (a, b) => a['AI-Generated Content Volume (TBs per year)'] - b['AI-Generated Content Volume (TBs per year)'],
      render: (value) => (
        <span style={{ fontWeight: 'bold' }}>
          {value.toFixed(1)} TBs
        </span>
      )
    },
    {
      title: 'Job Loss (%)',
      dataIndex: 'Job Loss Due to AI (%)',
      key: 'Job Loss Due to AI (%)',
      width: 100,
      sorter: (a, b) => a['Job Loss Due to AI (%)'] - b['Job Loss Due to AI (%)'],
      render: (value) => (
        <span style={{ 
          color: value > 30 ? '#ff4d4f' : value > 15 ? '#faad14' : '#52c41a',
          fontWeight: 'bold'
        }}>
          {value.toFixed(1)}%
        </span>
      )
    },
    {
      title: 'Revenue Increase (%)',
      dataIndex: 'Revenue Increase Due to AI (%)',
      key: 'Revenue Increase Due to AI (%)',
      width: 130,
      sorter: (a, b) => a['Revenue Increase Due to AI (%)'] - b['Revenue Increase Due to AI (%)'],
      render: (value) => (
        <span style={{ 
          color: value > 50 ? '#52c41a' : value > 25 ? '#faad14' : '#ff4d4f',
          fontWeight: 'bold'
        }}>
          {value.toFixed(1)}%
        </span>
      )
    },
    {
      title: 'Collaboration (%)',
      dataIndex: 'Human-AI Collaboration Rate (%)',
      key: 'Human-AI Collaboration Rate (%)',
      width: 120,
      sorter: (a, b) => a['Human-AI Collaboration Rate (%)'] - b['Human-AI Collaboration Rate (%)'],
      render: (value) => (
        <span style={{ 
          color: value > 60 ? '#52c41a' : value > 40 ? '#faad14' : '#ff4d4f',
          fontWeight: 'bold'
        }}>
          {value.toFixed(1)}%
        </span>
      )
    },
    {
      title: 'AI Tools',
      dataIndex: 'Top AI Tools Used',
      key: 'Top AI Tools Used',
      width: 120,
      render: (text) => (
        <Tooltip title={text}>
          <Tag color="purple">{text}</Tag>
        </Tooltip>
      )
    },
    {
      title: 'Regulation',
      dataIndex: 'Regulation Status',
      key: 'Regulation Status',
      width: 100,
      render: (text) => {
        const color = text === 'Strict' ? 'red' : text === 'Moderate' ? 'orange' : 'green';
        return <Tag color={color}>{text}</Tag>;
      }
    },
    {
      title: 'Consumer Trust (%)',
      dataIndex: 'Consumer Trust in AI (%)',
      key: 'Consumer Trust in AI (%)',
      width: 130,
      sorter: (a, b) => a['Consumer Trust in AI (%)'] - b['Consumer Trust in AI (%)'],
      render: (value) => (
        <span style={{ 
          color: value > 60 ? '#52c41a' : value > 40 ? '#faad14' : '#ff4d4f',
          fontWeight: 'bold'
        }}>
          {value.toFixed(1)}%
        </span>
      )
    },
    {
      title: 'Market Share (%)',
      dataIndex: 'Market Share of AI Companies (%)',
      key: 'Market Share of AI Companies (%)',
      width: 130,
      sorter: (a, b) => a['Market Share of AI Companies (%)'] - b['Market Share of AI Companies (%)'],
      render: (value) => (
        <span style={{ fontWeight: 'bold' }}>
          {value.toFixed(1)}%
        </span>
      )
    }
  ];

  return (
    <Card>
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Title level={4} style={{ margin: 0 }}>
          Data Explorer
        </Title>
        <Space>
          <Search
            placeholder="Search data..."
            allowClear
            onSearch={handleSearch}
            style={{ width: 300 }}
            prefix={<SearchOutlined />}
          />
          <Button 
            icon={<DownloadOutlined />} 
            onClick={handleExport}
            disabled={!filteredData || filteredData.length === 0}
          >
            Export CSV
          </Button>
        </Space>
      </div>
      
      <div style={{ marginBottom: 16, color: '#8c8c8c' }}>
        Showing {filteredData?.length || 0} of {total || 0} records
        {searchText && ` (filtered by "${searchText}")`}
      </div>

      <Table
        columns={columns}
        dataSource={filteredData}
        loading={loading}
        rowKey={(record, index) => `${record.Country}-${record.Year}-${record.Industry}-${index}`}
        pagination={{
          pageSize: 20,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) => 
            `${range[0]}-${range[1]} of ${total} items`,
          pageSizeOptions: ['10', '20', '50', '100']
        }}
        scroll={{ x: 1500 }}
        size="small"
      />
    </Card>
  );
};

export default DataTable;
