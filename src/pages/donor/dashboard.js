import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import Layout from '@/components/Common/Layout';
import DonationList from '@/components/Donation/DonationList';
import api from '@/utils/api';

export default function DonationHistory() {
  const { user } = useAuth();
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDonations = async () => {
      try {
        const res = await api.get('/donations/me');
        setDonations(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchDonations();
    }
  }, [user]);

  if (loading) {
    return (
      <Layout>
        <div className="text-center py-12">
          <p>Loading donation history...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">My Donation History</h1>
        <p className="text-lg">View all your donations</p>
      </div>

      <div className="mb-6">
        <h2 className="text-2xl font-semibold mb-4">All Donations</h2>
        <DonationList donations={donations} showRequest={true} />
      </div>
    </Layout>
  );
}