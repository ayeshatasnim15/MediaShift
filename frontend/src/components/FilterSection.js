import React from 'react';
import { Card, Row, Col, Select, Button, Space, Typography } from 'antd';
import { FilterOutlined, ClearOutlined } from '@ant-design/icons';

const { Option } = Select;
const { Title } = Typography;

const FilterSection = ({ datasetInfo, filters, onFilterChange }) => {
  const handleFilterChange = (key, value) => {
    onFilterChange({ [key]: value });
  };

  const handleClearFilters = () => {
    onFilterChange({ country: null, industry: null, year: null });
  };

  const hasActiveFilters = filters.country || filters.industry || filters.year;

  return (
    <Card className="filter-section">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Title level={4} style={{ margin: 0, display: 'flex', alignItems: 'center' }}>
          <FilterOutlined style={{ marginRight: 8, color: '#1890ff' }} />
          Filters & Search
        </Title>
        {hasActiveFilters && (
          <Button 
            icon={<ClearOutlined />} 
            onClick={handleClearFilters}
            size="small"
          >
            Clear All
          </Button>
        )}
      </div>
      
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} md={8}>
          <div>
            <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>
              Country
            </label>
            <Select
              placeholder="Select Country"
              value={filters.country}
              onChange={(value) => handleFilterChange('country', value)}
              style={{ width: '100%' }}
              allowClear
              showSearch
              filterOption={(input, option) =>
                option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
              }
            >
              {datasetInfo?.countries?.map(country => (
                <Option key={country} value={country}>
                  {country}
                </Option>
              ))}
            </Select>
          </div>
        </Col>
        
        <Col xs={24} sm={12} md={8}>
          <div>
            <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>
              Industry
            </label>
            <Select
              placeholder="Select Industry"
              value={filters.industry}
              onChange={(value) => handleFilterChange('industry', value)}
              style={{ width: '100%' }}
              allowClear
              showSearch
              filterOption={(input, option) =>
                option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
              }
            >
              {datasetInfo?.industries?.map(industry => (
                <Option key={industry} value={industry}>
                  {industry}
                </Option>
              ))}
            </Select>
          </div>
        </Col>
        
        <Col xs={24} sm={12} md={8}>
          <div>
            <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>
              Year
            </label>
            <Select
              placeholder="Select Year"
              value={filters.year}
              onChange={(value) => handleFilterChange('year', value)}
              style={{ width: '100%' }}
              allowClear
            >
              {datasetInfo?.years?.map(year => (
                <Option key={year} value={year}>
                  {year}
                </Option>
              ))}
            </Select>
          </div>
        </Col>
      </Row>
      
      {hasActiveFilters && (
        <div style={{ marginTop: 16, padding: 12, background: '#f6ffed', borderRadius: 6, border: '1px solid #b7eb8f' }}>
          <Space wrap>
            <span style={{ fontWeight: 500, color: '#52c41a' }}>Active Filters:</span>
            {filters.country && (
              <span style={{ background: '#e6f7ff', padding: '2px 8px', borderRadius: 4, fontSize: 12 }}>
                Country: {filters.country}
              </span>
            )}
            {filters.industry && (
              <span style={{ background: '#e6f7ff', padding: '2px 8px', borderRadius: 4, fontSize: 12 }}>
                Industry: {filters.industry}
              </span>
            )}
            {filters.year && (
              <span style={{ background: '#e6f7ff', padding: '2px 8px', borderRadius: 4, fontSize: 12 }}>
                Year: {filters.year}
              </span>
            )}
          </Space>
        </div>
      )}
    </Card>
  );
};

export default FilterSection;
