import React from 'react';
import { Layout } from 'antd';
import Dashboard from './components/Dashboard';
import './App.css';

const { Content } = Layout;

function App() {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Content>
        <Dashboard />
      </Content>
    </Layout>
  );
}

export default App;
