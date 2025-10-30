import Link from 'next/link';

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  completed: 'bg-green-100 text-green-800',
  failed: 'bg-red-100 text-red-800'
};

const DonationList = ({ donations, showRequest = true }) => {
  if (donations.length === 0) {
    return (
      <div className="bg-white p-8 rounded-xl shadow-md text-center">
        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h3 className="mt-2 text-lg font-medium text-gray-900">No donations found</h3>
        <p className="mt-1 text-gray-500">You haven't made any donations yet.</p>
        <div className="mt-6">
          <Link href="/donor/donate" className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
            Make a Donation
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {donations.map((donation) => (
        <div key={donation.id} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-baseline">
                <h3 className="text-2xl font-bold text-blue-600">₦{donation.amount.toLocaleString()}</h3>
                <span className={`ml-3 px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[donation.status]}`}>
                  {donation.status.charAt(0).toUpperCase() + donation.status.slice(1)}
                </span>
              </div>
              
              {showRequest && donation.request_title && (
                <p className="mt-1 text-gray-600">
                  <span className="font-medium">For:</span> {donation.request_title}
                </p>
              )}
              
              {donation.message && (
                <div className="mt-3 bg-gray-50 p-3 rounded-lg border-l-4 border-blue-300">
                  <p className="text-gray-600 italic">"{donation.message}"</p>
                </div>
              )}
              
              <div className="mt-3 flex items-center text-sm text-gray-500">
                <svg className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {new Date(donation.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
            </div>
            
            <div className="flex-shrink-0">
              <Link
                href={`/donor/history/${donation.id}`}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                View Details
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DonationList;