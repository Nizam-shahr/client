import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNotification } from '@/context/NotificationContext';
import Layout from '@/components/Common/Layout';
import RequestList from '@/components/Request/RequestList';
import DonationForm from '@/components/Donation/DonationForm';
import api from '@/utils/api';
import { PlusCircleOutlined } from '@ant-design/icons';
import { Card, Button, Typography, Modal, Spin } from 'antd';

const { Title, Text } = Typography;

export default function DonatePage() {
  const { user } = useAuth();
  const { showNotification } = useNotification();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDonationForm, setShowDonationForm] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await api.get('/requests?status=approved');
        setRequests(res.data);
      } catch (err) {
        console.error(err);
        showNotification('Failed to load requests', 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  const handleDonate = (request) => {
    setSelectedRequest(request);
    setShowDonationForm(true);
  };

  const handleDonationSubmit = async (donationData) => {
    try {
      await api.post('/donations', {
        ...donationData,
        request_id: selectedRequest?.id || null
      });
      setShowDonationForm(false);
      setSelectedRequest(null);
      showNotification('Donation successful! Thank you for your generosity.', 'success');
    } catch (err) {
      console.error(err);
      showNotification(err.response?.data?.message || 'Donation failed', 'error');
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
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <Title level={2}>Support Students in Need</Title>
          <Text type="secondary" style={{ fontSize: '16px' }}>
            Your generosity can make a significant difference in a student's educational journey
          </Text>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
          <Button
            type="primary"
            icon={<PlusCircleOutlined />}
            size="large"
            onClick={() => {
              setSelectedRequest(null);
              setShowDonationForm(true);
            }}
          >
            Make General Donation
          </Button>
        </div>

        <Card title="Approved Requests">
          <RequestList 
            requests={requests} 
            showActions={true}
            onAction={handleDonate}
            actionLabel="Donate Now"
          />
        </Card>

        <Modal
          title={selectedRequest ? `Donate to ${selectedRequest.title}` : 'Make General Donation'}
          visible={showDonationForm}
          onCancel={() => {
            setShowDonationForm(false);
            setSelectedRequest(null);
          }}
          footer={null}
          width={800}
        >
          <DonationForm
            request={selectedRequest}
            onSubmit={handleDonationSubmit}
            onCancel={() => {
              setShowDonationForm(false);
              setSelectedRequest(null);
            }}
          />
        </Modal>
      </div>
    </Layout>
  );
}