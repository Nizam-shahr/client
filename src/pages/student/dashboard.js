import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNotification } from '@/context/NotificationContext';
import Layout from '@/components/Common/Layout';
import RequestList from '@/components/Request/RequestList';
import RequestForm from '@/components/Request/RequestForm';
import api from '@/utils/api';
import { PlusOutlined } from '@ant-design/icons';
import { Card, Statistic, Row, Col, Button, Modal, Spin, Typography } from 'antd';

const { Title, Text } = Typography;

const StatCard = ({ title, value, color }) => {
  const colors = {
    blue: { backgroundColor: '#e6f7ff', color: '#1890ff' },
    green: { backgroundColor: '#f6ffed', color: '#52c41a' },
    purple: { backgroundColor: '#f9f0ff', color: '#722ed1' },
    indigo: { backgroundColor: '#f0f5ff', color: '#2f54eb' }
  };

  return (
    <Card style={colors[color]} bordered={false}>
      <Statistic title={title} value={value} />
    </Card>
  );
};

export default function StudentDashboard() {
  const { user } = useAuth();
  const { showNotification } = useNotification();
  const [requests, setRequests] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalRequests: 0,
    approvedRequests: 0,
    completedRequests: 0,
    totalReceived: 0
  });

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await api.get('/requests/me');
        setRequests(res.data);
        
        const total = res.data.length;
        const approved = res.data.filter(r => r.status === 'approved').length;
        const completed = res.data.filter(r => r.status === 'completed').length;
        const received = res.data.reduce((sum, r) => sum + (r.amount_raised || 0), 0);
        
        setStats({
          totalRequests: total,
          approvedRequests: approved,
          completedRequests: completed,
          totalReceived: received
        });
      } catch (err) {
        console.error(err);
        showNotification('Failed to load requests', 'error');
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchRequests();
  }, [user]);

  const handleNewRequest = async (requestData) => {
    try {
      const res = await api.post('/requests', requestData);
      setRequests([res.data.request, ...requests]);
      setShowForm(false);
      showNotification('Request created successfully!', 'success');
    } catch (err) {
      console.error(err);
      showNotification(err.response?.data?.message || 'Failed to create request', 'error');
    }
  };

  if (loading) {
    return (
      <Layout>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '300px' }}>
          <Spin size="large" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px' }}>
        <div style={{ marginBottom: '24px' }}>
          <Title level={2}>Student Dashboard</Title>
          <Text type="secondary">Welcome back, {user?.name}</Text>
        </div>

        <Row gutter={16} style={{ marginBottom: '24px' }}>
          <Col xs={24} sm={12} md={6} lg={6}>
            <StatCard
              title="Total Requests"
              value={stats.totalRequests}
              color="blue"
            />
          </Col>
          <Col xs={24} sm={12} md={6} lg={6}>
            <StatCard
              title="Approved Requests"
              value={stats.approvedRequests}
              color="green"
            />
          </Col>
          <Col xs={24} sm={12} md={6} lg={6}>
            <StatCard
              title="Completed Requests"
              value={stats.completedRequests}
              color="purple"
            />
          </Col>
          <Col xs={24} sm={12} md={6} lg={6}>
            <StatCard
              title="Total Received"
              value={`₦${stats.totalReceived.toLocaleString()}`}
              color="indigo"
            />
          </Col>
        </Row>

        <Card
          title="My Requests"
          extra={
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => setShowForm(true)}
            >
              New Request
            </Button>
          }
        >
          <RequestList requests={requests} showActions={true} />
        </Card>

        <Modal
          title="Create New Request"
          visible={showForm}
          onCancel={() => setShowForm(false)}
          footer={null}
          width={800}
        >
          <RequestForm 
            onSubmit={handleNewRequest} 
            onCancel={() => setShowForm(false)} 
          />
        </Modal>
      </div>
    </Layout>
  );
}