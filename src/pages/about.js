import Layout from '@/components/Common/Layout';
import { 
  BookOutlined, 
  SafetyOutlined, 
  SyncOutlined, 
  HeartOutlined,
  ArrowRightOutlined 
} from '@ant-design/icons';
import { 
  Row, 
  Col, 
  Typography, 
  Card, 
  List, 
  Divider,
  Space,
  Avatar 
} from 'antd';

const { Title, Text, Paragraph } = Typography;

const features = [
  {
    name: 'Student Support',
    description: 'Direct financial assistance to students in need',
    icon: <BookOutlined style={{ fontSize: '24px' }} />,
    color: '#1890ff'
  },
  {
    name: 'Verified Requests',
    description: 'All requests are thoroughly vetted by university administration',
    icon: <SafetyOutlined style={{ fontSize: '24px' }} />,
    color: '#52c41a'
  },
  {
    name: 'Transparent Process',
    description: 'Full visibility into how donations are used',
    icon: <SyncOutlined style={{ fontSize: '24px' }} />,
    color: '#faad14'
  },
  {
    name: 'Community Impact',
    description: 'Collective effort to support education',
    icon: <HeartOutlined style={{ fontSize: '24px' }} />,
    color: '#f5222d'
  },
];

export default function About() {
  return (
    <Layout>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '24px' }}>
        <Space direction="vertical" size="large" style={{ width: '100%', textAlign: 'center', marginBottom: 48 }}>
          <Title level={2}>About Al-Hikmah Donation Portal</Title>
          <Text type="secondary" style={{ fontSize: 16, maxWidth: 800, margin: '0 auto' }}>
            Bridging the gap between generosity and need in our university community
          </Text>
        </Space>

        <Row gutter={[48, 48]} style={{ marginBottom: 48 }}>
          <Col xs={24} md={12}>
            <Card bordered={false}>
              <Title level={3}>Our Mission</Title>
              <Paragraph>
                The Al-Hikmah Donation Portal is a platform designed to connect students in financial need with generous donors within and outside the university community.
              </Paragraph>
              <Paragraph>
                Our mission is to ensure that no student drops out of school due to financial constraints. We provide a transparent and secure way for donors to support students directly.
              </Paragraph>
            </Card>
          </Col>
          <Col xs={24} md={12}>
            <Card bordered={false}>
              <Title level={3}>How It Works</Title>
              <List
                itemLayout="horizontal"
                dataSource={[
                  'Students submit verified financial aid requests',
                  'University administrators review and approve requests',
                  'Donors browse and contribute to approved requests',
                  'Funds are disbursed directly to the students\' accounts'
                ]}
                renderItem={(item, index) => (
                  <List.Item>
                    <List.Item.Meta
                      avatar={
                        <Avatar 
                          style={{ backgroundColor: '#1890ff', color: 'white' }}
                        >
                          {index + 1}
                        </Avatar>
                      }
                      description={<Text type="secondary">{item}</Text>}
                    />
                  </List.Item>
                )}
              />
            </Card>
          </Col>
        </Row>

        <Divider orientation="center">
          <Title level={3}>Key Features</Title>
        </Divider>

        <Row gutter={[24, 24]} style={{ marginTop: 48 }}>
          {features.map((feature, index) => (
            <Col key={index} xs={24} sm={12} md={6}>
              <Card 
                hoverable
                style={{ textAlign: 'center', height: '100%' }}
                bodyStyle={{ padding: 24 }}
              >
                <Avatar 
                  size={64} 
                  icon={feature.icon} 
                  style={{ 
                    backgroundColor: feature.color, 
                    color: 'white',
                    marginBottom: 16
                  }} 
                />
                <Title level={4} style={{ marginBottom: 8 }}>{feature.name}</Title>
                <Text type="secondary">{feature.description}</Text>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </Layout>
  );
}