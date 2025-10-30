import Link from 'next/link';

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  approved: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800',
  completed: 'bg-purple-100 text-purple-800'
};

export default function RequestCard({ request, showActions = false, onAction, actionLabel }) {
  const progressPercentage = request.amount_raised
    ? Math.min(100, (request.amount_raised / request.amount) * 100)
    : 0;

  return (
    <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-800 mb-2">{request.title}</h3>
          <p className="text-gray-600 mb-4">{request.description}</p>
          
          <div className="mb-4">
            <div className="flex justify-between text-sm font-medium text-gray-700 mb-1">
              <span>₦{request.amount_raised?.toLocaleString() || '0'} raised</span>
              <span>₦{request.amount.toLocaleString()} goal</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div 
                className="bg-blue-600 h-2.5 rounded-full" 
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[request.status]}`}>
              {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
            </span>
            <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
              {request.category}
            </span>
          </div>
        </div>
        
        {showActions && (
          <div className="flex-shrink-0">
            <button
              onClick={() => onAction(request)}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              {actionLabel}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}