import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNotification } from '@/context/NotificationContext';
import Layout from '@/components/Common/Layout';
import RequestList from '@/components/Request/RequestList';
import api from '@/utils/api';
import { FilterOutlined } from '@ant-design/icons';
import { Card, Select, Typography, Spin } from 'antd';

const { Title, Text } = Typography;
const { Option } = Select;

export default function AdminRequests() {
  const { user } = useAuth();
  const { showNotification } = useNotification();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('pending');

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await api.get(`/requests?status=${statusFilter}`);
        setRequests(res.data);
      } catch (err) {
        showNotification('Failed to load requests', 'error');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, [statusFilter]);

  const updateRequestStatus = async (requestId, status) => {
    try {
      await api.put(`/requests/${requestId}/status`, { status });
      setRequests(requests.map(req => 
        req.id === requestId ? { ...req, status } : req
      ));
      showNotification('Request status updated successfully', 'success');
    } catch (err) {
      showNotification(err.response?.data?.message || 'Failed to update status', 'error');
      console.error(err);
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
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '24px' }}>
        <div style={{ marginBottom: '24px' }}>
          <Title level={2}>Manage Requests</Title>
          <Text type="secondary">Review and approve student requests</Text>
        </div>

        <Card
          title="Student Requests"
          extra={
            <Select
              value={statusFilter}
              onChange={setStatusFilter}
              style={{ width: 200 }}
              suffixIcon={<FilterOutlined />}
            >
              <Option value="pending">Pending</Option>
              <Option value="approved">Approved</Option>
              <Option value="rejected">Rejected</Option>
              <Option value="completed">Completed</Option>
              <Option value="">All Requests</Option>
            </Select>
          }
        >
          <Text type="secondary" style={{ display: 'block', marginBottom: '16px' }}>
            Showing {requests.length} {statusFilter ? statusFilter : ''} requests
          </Text>
          <RequestList 
            requests={requests} 
            showActions={true}
            onAction={updateRequestStatus}
            actionLabel="Update Status"
          />
        </Card>
      </div>
    </Layout>
  );
}