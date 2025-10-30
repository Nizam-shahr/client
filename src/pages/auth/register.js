import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '@/context/AuthContext';
import { UserOutlined, MailOutlined, LockOutlined, PhoneOutlined, HomeOutlined, IdcardOutlined } from '@ant-design/icons';
import { Form, Input, Button, Typography, Card, Divider, Select, message } from 'antd';
import Link from 'next/link';

const { Title, Text } = Typography;
const { Option } = Select;
const { TextArea } = Input;

export default function Register() {
  const [form] = Form.useForm();
  const router = useRouter();
  const { role } = router.query;
  const { register } = useAuth();

  const [userRole, setUserRole] = useState(role || 'student');

  useEffect(() => {
    if (role) {
      setUserRole(role);
      form.setFieldsValue({ role });
    }
  }, [role]);

  const onFinish = (values) => {
    if (values.password !== values.confirmPassword) {
      message.error('Passwords do not match!');
      return;
    }
    register(values);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
      <Card className="w-full max-w-md shadow-2xl">
        <Title level={2} className="text-center mb-6">
          Register as a {userRole === 'student' ? 'Student' : 'Donor'}
        </Title>

        <Form
          form={form}
          name="register"
          initialValues={{ role: userRole }}
          onFinish={onFinish}
          layout="vertical"
        >
          <Form.Item
            name="name"
            label="Full Name"
            rules={[{ required: true, message: 'Please input your full name!' }]}
          >
            <Input prefix={<UserOutlined />} placeholder="Full Name" />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true, message: 'Please input your email!' }]}
          >
            <Input prefix={<MailOutlined />} placeholder="Email" />
          </Form.Item>

          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true, message: 'Please input your password!' }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Password" />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            label="Confirm Password"
            dependencies={['password']}
            rules={[
              { required: true, message: 'Please confirm your password!' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('The two passwords do not match!'));
                },
              }),
            ]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Confirm Password" />
          </Form.Item>

          <Form.Item
            name="role"
            label="Role"
            rules={[{ required: true }]}
          >
            <Select onChange={(value) => setUserRole(value)}>
              <Option value="student">Student</Option>
              <Option value="donor">Donor</Option>
            </Select>
          </Form.Item>

          {userRole === 'student' && (
            <Form.Item
              name="matric_number"
              label="Matric Number"
              rules={[{ required: true, message: 'Please input your matric number!' }]}
            >
              <Input prefix={<IdcardOutlined />} placeholder="Matric Number" />
            </Form.Item>
          )}

          <Form.Item
            name="phone"
            label="Phone Number"
            rules={[{ required: true, message: 'Please input your phone number!' }]}
          >
            <Input prefix={<PhoneOutlined />} placeholder="Phone Number" />
          </Form.Item>

          <Form.Item
            name="address"
            label="Address"
            rules={[{ required: true, message: 'Please input your address!' }]}
          >
            <TextArea prefix={<HomeOutlined />} placeholder="Address" rows={3} />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block size="large">
              Register
            </Button>
          </Form.Item>
        </Form>

        <Divider>or</Divider>
        
        <div className="text-center">
          <Text>
            Already have an account?{' '}
            <Link href="/auth/login" className="text-blue-600 font-medium">
              Login here
            </Link>
          </Text>
        </div>
      </Card>
    </div>
  );
}