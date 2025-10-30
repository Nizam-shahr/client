import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '@/context/AuthContext';
import Layout from '@/components/Common/Layout';
import RequestList from '@/components/Request/RequestList';
import api from '@/utils/api';
import { 
  BarChartOutlined, 
  ClockCircleOutlined, 
  CheckCircleOutlined, 
  DollarOutlined 
} from '@ant-design/icons';
import { Card, Statistic, Row, Col, Typography, Space } from 'antd';
import Link from 'next/link';
import Loader from '@/components/UI/Loader';

const { Title, Text } = Typography;

const StatCard = ({ title, value, icon: Icon, color }) => {
  const colors = {
    blue: { background: '#e6f7ff', color: '#1890ff' },
    yellow: { background: '#fffbe6', color: '#faad14' },
    green: { background: '#f6ffed', color: '#52c41a' },
    indigo: { background: '#f0f5ff', color: '#1d39c4' }
  };

  return (
    <Card>
      <Space size="middle">
        <div 
          style={{ 
            backgroundColor: colors[color].background,
            color: colors[color].color,
            borderRadius: '8px',
            padding: '12px',
            fontSize: '24px'
          }}
        >
          <Icon />
        </div>
        <div>
          <Text type="secondary">{title}</Text>
          <Title level={3} style={{ margin: 0 }}>{value}</Title>
        </div>
      </Space>
    </Card>
  );
};

export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [requests, setRequests] = useState([]);
  const [stats, setStats] = useState({
    totalRequests: 0,
    pendingRequests: 0,
    approvedRequests: 0,
    totalDonations: 0
  });

  useEffect(() => {
    // Only proceed if loading is finished
    if (!loading) {
      if (!user) {
        // If no user, redirect to login
        router.push('/auth/login');
      } else if (user.role !== 'admin') {
        // If not an admin, redirect to home (or another appropriate page)
        router.push('/');
      } else {
        // If admin, fetch data
        fetchData();
      }
    }
  }, [user, loading, router]);

  const fetchData = async () => {
    try {
      const [requestsRes, donationsRes] = await Promise.all([
        api.get('/requests'),
        api.get('/donations')
      ]);

      setRequests(requestsRes.data);

      // Calculate stats
      const totalRequests = requestsRes.data.length;
      const pendingRequests = requestsRes.data.filter(r => r.status === 'pending').length;
      const approvedRequests = requestsRes.data.filter(r => r.status === 'approved').length;
      const totalDonations = donationsRes.data.reduce((sum, d) => sum + d.amount, 0);

      setStats({
        totalRequests,
        pendingRequests,
        approvedRequests,
        totalDonations: `₦${totalDonations.toLocaleString()}`
      });
    } catch (err) {
      console.error(err);
    }
  };

  // Show loader during initial auth loading or redirect
  if (loading || !user || user.role !== 'admin') {
    return <Loader fullPage={!user || user.role !== 'admin'} />;
  }

  return (
    <Layout>
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <div>
          <Title level={2}>Admin Dashboard</Title>
          <Text type="secondary">Welcome back, {user?.name}</Text>
        </div>

        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} md={6}>
            <StatCard
              title="Total Requests"
              value={stats.totalRequests}
              icon={BarChartOutlined}
              color="blue"
            />
          </Col>
          <Col xs={24} sm={12} md={6}>
            <StatCard
              title="Pending Requests"
              value={stats.pendingRequests}
              icon={ClockCircleOutlined}
              color="yellow"
            />
          </Col>
          <Col xs={24} sm={12} md={6}>
            <StatCard
              title="Approved Requests"
              value={stats.approvedRequests}
              icon={CheckCircleOutlined}
              color="green"
            />
          </Col>
          <Col xs={24} sm={12} md={6}>
            <StatCard
              title="Total Donations"
              value={stats.totalDonations}
              icon={DollarOutlined}
              color="indigo"
            />
          </Col>
        </Row>

        <Card
          title="Recent Requests"
          extra={
            <Link href="/admin/requests">
              <h2>View all →</h2>
            </Link>
          }
        >
          <RequestList 
            requests={requests.slice(0, 5)} 
            showActions={false}
          />
        </Card>
      </Space>
    </Layout>
  );
}