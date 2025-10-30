import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNotification } from '@/context/NotificationContext';
import Layout from '@/components/Common/Layout';
import DonationList from '@/components/Donation/DonationList';
import api from '@/utils/api';
import { SyncOutlined } from '@ant-design/icons';
import { Card, Button, Typography, Spin } from 'antd';

const { Title, Text } = Typography;

export default function DonationHistory() {
  const { user } = useAuth();
  const { showNotification } = useNotification();
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchDonations = async () => {
    try {
      const res = await api.get('/donations/me');
      setDonations(res.data);
    } catch (err) {
      console.error(err);
      showNotification('Failed to load donation history', 'error');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (user) fetchDonations();
  }, [user]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchDonations();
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
        <div style={{ display: 'flex', flexDirection: 'column', marginBottom: '24px' }}>
          <Title level={2}>My Donation History</Title>
          <Text type="secondary">All your generous contributions at a glance</Text>
          <Button
            icon={<SyncOutlined spin={refreshing} />}
            onClick={handleRefresh}
            disabled={refreshing}
            style={{ alignSelf: 'flex-end' }}
          >
            Refresh
          </Button>
        </div>

        <Card>
          <DonationList donations={donations} showRequest={true} />
        </Card>
      </div>
    </Layout>
  );
}