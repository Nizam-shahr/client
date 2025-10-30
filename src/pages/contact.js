import Layout from '@/components/Common/Layout';
import { 
  MailOutlined, 
  PhoneOutlined, 
  EnvironmentOutlined,
  UserOutlined
} from '@ant-design/icons';
import { 
  Row, 
  Col, 
  Card, 
  Typography, 
  Form, 
  Input, 
  Button,
  Divider,
  Avatar,
  Space
} from 'antd';

const { Title, Text } = Typography;
const { TextArea } = Input;

export default function Contact() {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    console.log('Received values:', values);
    // Handle form submission here
  };

  return (
    <Layout>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: 24 }}>
        {/* Header Section */}
        <Space direction="vertical" size="middle" style={{ width: '100%', textAlign: 'center', marginBottom: 48 }}>
          <Title level={2}>Contact Us</Title>
          <Text type="secondary" style={{ fontSize: 16 }}>
            We're here to help with any questions about the donation process
          </Text>
        </Space>

        <Row gutter={[48, 48]}>
          {/* Contact Information Column */}
          <Col xs={24} lg={12}>
            <Card bordered={false} style={{ boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.03)' }}>
              <Title level={4} style={{ marginBottom: 24 }}>Get in Touch</Title>
              
              <Space direction="vertical" size="large" style={{ width: '100%' }}>
                {/* Email */}
                <div style={{ display: 'flex', alignItems: 'flex-start' }}>
                  <Avatar 
                    size={40} 
                    icon={<MailOutlined />} 
                    style={{ 
                      backgroundColor: '#1890ff',
                      color: 'white',
                      marginRight: 16
                    }} 
                  />
                  <div>
                    <Text strong style={{ display: 'block' }}>Email</Text>
                    <a href="mailto:donations@alhikmah.edu.ng">donations@alhikmah.edu.ng</a>
                  </div>
                </div>

                {/* Phone */}
                <div style={{ display: 'flex', alignItems: 'flex-start' }}>
                  <Avatar 
                    size={40} 
                    icon={<PhoneOutlined />} 
                    style={{ 
                      backgroundColor: '#52c41a',
                      color: 'white',
                      marginRight: 16
                    }} 
                  />
                  <div>
                    <Text strong style={{ display: 'block' }}>Phone</Text>
                    <a href="tel:+2348123456789">+234 812 345 6789</a>
                  </div>
                </div>

                {/* Address */}
                <div style={{ display: 'flex', alignItems: 'flex-start' }}>
                  <Avatar 
                    size={40} 
                    icon={<EnvironmentOutlined />} 
                    style={{ 
                      backgroundColor: '#faad14',
                      color: 'white',
                      marginRight: 16
                    }} 
                  />
                  <div>
                    <Text strong style={{ display: 'block' }}>Address</Text>
                    <Text type="secondary">
                      Computer Science Department<br />
                      Al-Hikmah University<br />
                      Ilorin, Nigeria
                    </Text>
                  </div>
                </div>
              </Space>
            </Card>
          </Col>

          {/* Contact Form Column */}
          <Col xs={24} lg={12}>
            <Card bordered={false} style={{ boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.03)' }}>
              <Title level={4} style={{ marginBottom: 24 }}>Send Us a Message</Title>
              
              <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
              >
                <Form.Item
                  name="name"
                  label="Your Name"
                  rules={[{ required: true, message: 'Please input your name' }]}
                >
                  <Input 
                    prefix={<UserOutlined />} 
                    placeholder="Enter your name" 
                    size="large"
                  />
                </Form.Item>

                <Form.Item
                  name="email"
                  label="Email Address"
                  rules={[
                    { 
                      required: true, 
                      message: 'Please input your email' 
                    },
                    {
                      type: 'email',
                      message: 'Please enter a valid email',
                    },
                  ]}
                >
                  <Input 
                    prefix={<MailOutlined />} 
                    placeholder="Enter your email" 
                    size="large"
                  />
                </Form.Item>

                <Form.Item
                  name="message"
                  label="Message"
                  rules={[{ required: true, message: 'Please input your message' }]}
                >
                  <TextArea 
                    rows={4} 
                    placeholder="Enter your message" 
                    size="large"
                  />
                </Form.Item>

                <Form.Item>
                  <Button 
                    type="primary" 
                    htmlType="submit" 
                    block
                    size="large"
                  >
                    Send Message
                  </Button>
                </Form.Item>
              </Form>
            </Card>
          </Col>
        </Row>
      </div>
    </Layout>
  );
}