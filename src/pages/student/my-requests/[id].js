import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNotification } from '@/context/NotificationContext';
import Layout from '@/components/Common/Layout';
import api from '@/utils/api';
import { ArrowLeftOutlined, DollarOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';
import { Card, Button, Typography, Tag, Divider, Spin, List, Space, Row, Col } from 'antd';

const { Title, Text } = Typography;

const statusIcons = {
  pending: <CheckCircleOutlined style={{ color: '#faad14' }} />,
  approved: <CheckCircleOutlined style={{ color: '#52c41a' }} />,
  rejected: <CloseCircleOutlined style={{ color: '#ff4d4f' }} />,
  completed: <CheckCircleOutlined style={{ color: '#722ed1' }} />
};

const statusColors = {
  pending: 'gold',
  approved: 'green',
  rejected: 'red',
  completed: 'purple'
};

export default function RequestDetails() {
  const router = useRouter();
  const { id } = router.query;
  const { user } = useAuth();
  const { showNotification } = useNotification();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    const fetchRequest = async () => {
      try {
        const res = await api.get(`/requests/${id}`);
        setRequest(res.data.request);
        setDonations(res.data.donations);
      } catch (err) {
        showNotification('Failed to load request details', 'error');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (id && user) fetchRequest();
  }, [id, user]);

  if (loading) {
    return (
      <Layout>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '300px' }}>
          <Spin size="large" />
        </div>
      </Layout>
    );
  }

  if (!request) {
    return (
      <Layout>
        <div style={{ textAlign: 'center', padding: '48px 0' }}>
          <Text type="secondary">Request not found</Text>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px' }}>
        <Button 
          type="text" 
          icon={<ArrowLeftOutlined />} 
          onClick={() => router.back()}
          style={{ marginBottom: '24px' }}
        >
          Back to requests
        </Button>

        <Card
          title={<Title level={3}>{request.title}</Title>}
          extra={
            <Tag color={statusColors[request.status]}>
              {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
            </Tag>
          }
        >
          <Text style={{ display: 'block', marginBottom: '24px' }}>{request.description}</Text>

          <Row gutter={24} style={{ marginBottom: '24px' }}>
            <Col xs={24} md={12}>
              <Title level={4}>Request Details</Title>
              <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                <div>
                  <Text strong>Amount Needed:</Text>{' '}
                  <Text>₦{request.amount.toLocaleString()}</Text>
                </div>
                <div>
                  <Text strong>Amount Raised:</Text>{' '}
                  <Text>₦{(request.amount_raised || 0).toLocaleString()}</Text>
                </div>
                <div>
                  <Text strong>Category:</Text>{' '}
                  <Text>{request.category}</Text>
                </div>
                <div>
                  <Text strong>Status:</Text>{' '}
                  <Space>
                    {statusIcons[request.status]}
                    <Text>{request.status.charAt(0).toUpperCase() + request.status.slice(1)}</Text>
                  </Space>
                </div>
                <div>
                  <Text strong>Date Submitted:</Text>{' '}
                  <Text>{new Date(request.createdAt).toLocaleDateString()}</Text>
                </div>
              </Space>
            </Col>

            {request.admin_notes && (
              <Col xs={24} md={12}>
                <Title level={4}>Admin Notes</Title>
                <Card style={{ backgroundColor: '#fafafa' }}>
                  <Text>{request.admin_notes}</Text>
                </Card>
              </Col>
            )}
          </Row>

          <Divider />

          <Title level={4}>Donations Received ({donations.length})</Title>
          {donations.length > 0 ? (
            <List
              itemLayout="vertical"
              dataSource={donations}
              renderItem={(donation) => (
                <List.Item
                  key={donation.id}
                  extra={
                    <Text type="secondary">
                      {new Date(donation.createdAt).toLocaleDateString()}
                    </Text>
                  }
                >
                  <List.Item.Meta
                    title={`₦${donation.amount.toLocaleString()}`}
                    description={`From: ${donation.donor_name}`}
                  />
                  {donation.message && (
                    <Text type="secondary" italic>
                      "{donation.message}"
                    </Text>
                  )}
                </List.Item>
              )}
            />
          ) : (
            <Card style={{ textAlign: 'center', backgroundColor: '#fafafa' }}>
              <Text type="secondary">No donations received yet</Text>
            </Card>
          )}
        </Card>
      </div>
    </Layout>
  );
}