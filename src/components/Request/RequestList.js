import Link from 'next/link';

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  approved: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800',
  completed: 'bg-purple-100 text-purple-800'
};

const RequestList = ({ requests, showActions = false }) => {
  if (requests.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md text-center">
        <p className="text-gray-600">No requests found</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {requests.map((request) => (
        <div key={request.id} className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-xl font-semibold mb-2">{request.title}</h3>
              <p className="text-gray-600 mb-2">{request.description}</p>
              <div className="flex items-center space-x-4">
                <span className="font-medium">Amount: ₦{request.amount.toLocaleString()}</span>
                {request.amount_raised !== undefined && (
                  <span className="font-medium">
                    Raised: ₦{request.amount_raised.toLocaleString()}
                  </span>
                )}
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[request.status]}`}
                >
                  {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                </span>
              </div>
            </div>
            {showActions && (
              <div className="flex space-x-2">
                <Link
                  href={`/student/my-requests/${request.id}`}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
                >
                  View
                </Link>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default RequestList;