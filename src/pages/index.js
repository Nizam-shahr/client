import Layout from '@/components/Common/Layout';
import { useAuth } from '@/context/AuthContext';

export default function Home() {
  const { isAuthenticated, user } = useAuth();

  return (
    <Layout>
      <div className="text-center py-12">
        <h1 className="text-4xl font-bold mb-6">Welcome to Al-Hikmah Donation Portal</h1>
        <p className="text-xl mb-8">
          Connecting students in need with generous donors to support educational dreams
        </p>

        {!isAuthenticated ? (
          <div className="space-x-4">
            <a
              href="/auth/register?role=student"
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg text-lg"
            >
              I Need Help
            </a>
            <a
              href="/auth/register?role=donor"
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg text-lg"
            >
              I Want to Help
            </a>
          </div>
        ) : (
          <a
            href={`/${user.role}/dashboard`}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg text-lg"
          >
            Go to Dashboard
          </a>
        )}
      </div>

      <div className="grid md:grid-cols-3 gap-8 my-12">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-4">For Students</h2>
          <p>
            Submit your financial aid requests and get support from generous donors to continue your
            education without financial barriers.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-4">For Donors</h2>
          <p>
            Support students in need by contributing to verified requests. Track how your donations
            make a difference.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-4">Transparent Process</h2>
          <p>
            Our platform ensures complete transparency with verified requests and real-time updates
            on fund utilization.
          </p>
        </div>
      </div>
    </Layout>
  );
}