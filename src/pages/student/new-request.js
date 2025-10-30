import { useState } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '@/context/AuthContext';
import Layout from '@/components/Common/Layout';
import RequestForm from '@/components/Request/RequestForm';
import api from '@/utils/api';
import toast from 'react-hot-toast';

export default function NewRequest() {
  const { user } = useAuth();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (formData) => {
    try {
      setIsSubmitting(true);
      const response = await api.post('/requests', formData);
      toast.success('Request submitted successfully!');
      router.push('/student/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit request');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-gray-900">Create New Request</h1>
            <p className="mt-1 text-sm text-gray-500">
              Fill out the form below to submit a new financial aid request
            </p>
          </div>
          <div className="p-6">
            <RequestForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
          </div>
        </div>
      </div>
    </Layout>
  );
}