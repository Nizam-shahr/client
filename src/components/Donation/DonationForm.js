import { useState } from 'react';
import { 
  CheckCircleOutlined, 
  CreditCardOutlined, 
  BankOutlined, 
  SwapOutlined 
} from '@ant-design/icons';
import { 
  Form, 
  Input, 
  Button, 
  Card, 
  Typography, 
  Radio, 
  Space, 
  Divider,
  InputNumber
} from 'antd';

const { Title, Text } = Typography;
const { TextArea } = Input;

const paymentMethods = [
  { id: 'bank', name: 'Bank Transfer', icon: <BankOutlined /> },
  { id: 'credit', name: 'Credit Card', icon: <CreditCardOutlined /> },
  { id: 'debit', name: 'Debit Card', icon: <CreditCardOutlined /> },
  { id: 'paypal', name: 'PayPal', icon: <SwapOutlined /> }
];

const DonationForm = ({ request, onSubmit, onCancel }) => {
  const [form] = Form.useForm();
  const [paymentMethod, setPaymentMethod] = useState(paymentMethods[0].id);

  const onFinish = (values) => {
    onSubmit({
      ...values,
      payment_method: paymentMethod,
      amount: parseFloat(values.amount)
    });
  };

  return (
    <Card 
      style={{ maxWidth: 800, margin: '0 auto' }}
      bodyStyle={{ padding: 24 }}
    >
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <Title level={3}>
          {request ? `Support: ${request.title}` : 'Make a General Donation'}
        </Title>
        <Text type="secondary">
          {request?.description || 'Your contribution will help students in need'}
        </Text>
      </div>

      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{
          amount: request?.amount || '',
          message: '',
          transaction_id: ''
        }}
      >
        <Form.Item
          label="Amount (₦)"
          name="amount"
          rules={[
            { 
              required: true, 
              message: 'Please enter donation amount' 
            },
            { 
              type: 'number',
              min: 1,
              message: 'Amount must be at least ₦1'
            }
          ]}
        >
          <InputNumber
            style={{ width: '100%' }}
            formatter={(value) => `₦ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
            parser={(value) => value.replace(/₦\s?|(,*)/g, '')}
            size="large"
          />
        </Form.Item>

        <Form.Item
          label="Payment Method"
          name="payment_method"
          rules={[{ required: true, message: 'Please select payment method' }]}
        >
          <Radio.Group 
            onChange={(e) => setPaymentMethod(e.target.value)}
            value={paymentMethod}
          >
            <Space direction="vertical" style={{ width: '100%' }}>
              {paymentMethods.map((method) => (
                <Radio.Button 
                  key={method.id} 
                  value={method.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    height: 'auto',
                    padding: '12px 16px'
                  }}
                >
                  <Space>
                    {method.icon}
                    <Text>{method.name}</Text>
                  </Space>
                </Radio.Button>
              ))}
            </Space>
          </Radio.Group>
        </Form.Item>

        <Form.Item
          label="Transaction ID"
          name="transaction_id"
          rules={[
            { 
              required: true, 
              message: 'Please enter transaction reference' 
            }
          ]}
        >
          <Input 
            size="large" 
            placeholder="Enter transaction reference" 
          />
        </Form.Item>

        <Form.Item
          label="Message (Optional)"
          name="message"
        >
          <TextArea 
            rows={4} 
            placeholder="Add an encouraging message..." 
          />
        </Form.Item>

        <Divider />

        <Form.Item style={{ marginBottom: 0 }}>
          <Space style={{ float: 'right' }}>
            <Button 
              size="large" 
              onClick={onCancel}
            >
              Cancel
            </Button>
            <Button 
              type="primary" 
              htmlType="submit" 
              size="large"
              icon={<CheckCircleOutlined />}
            >
              Submit Donation
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default DonationForm;