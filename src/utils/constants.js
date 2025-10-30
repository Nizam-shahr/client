// client/src/utils/constants.js
export const categories = [
    'Tuition Fees',
    'Medical Expenses',
    'Accommodation',
    'Study Materials',
    'Transportation',
    'Food & Living',
    'Emergency',
    'Other'
  ];
  
  export const donationStatuses = {
    pending: { color: 'bg-yellow-100 text-yellow-800', icon: '⏳' },
    completed: { color: 'bg-green-100 text-green-800', icon: '✓' },
    failed: { color: 'bg-red-100 text-red-800', icon: '✗' }
  };
  
  export const requestStatuses = {
    pending: { color: 'bg-yellow-100 text-yellow-800', icon: '⏳' },
    approved: { color: 'bg-green-100 text-green-800', icon: '✓' },
    rejected: { color: 'bg-red-100 text-red-800', icon: '✗' },
    completed: { color: 'bg-purple-100 text-purple-800', icon: '★' }
  };
  
  export const userRoles = {
    admin: { color: 'bg-purple-100 text-purple-800' },
    donor: { color: 'bg-blue-100 text-blue-800' },
    student: { color: 'bg-green-100 text-green-800' }
  };