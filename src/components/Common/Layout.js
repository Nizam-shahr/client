import { useRouter } from 'next/router';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/Common/Navbar';
import Footer from '@/components/Common/Footer';
import Loader from '@/components/UI/Loader';
import Notification from '@/components/UI/Notification';
import { motion } from 'framer-motion';

const Layout = ({ children }) => {
  const { user, isAuthenticated, loading, logout } = useAuth();
  const router = useRouter();

  if (loading) {
    return <Loader fullPage />;
  }

  // Redirect to login if not authenticated and not on a public page
  const publicPaths = ['/', '/about', '/contact', '/auth/login', '/auth/register'];
  if (!isAuthenticated && !publicPaths.includes(router.pathname)) {
    router.push('/auth/login');
    return <Loader fullPage />;
  }

  // Redirect to dashboard if authenticated and on login/register
  if (isAuthenticated && ['/auth/login', '/auth/register'].includes(router.pathname)) {
    router.push(`/${user.role}/dashboard`);
    return <Loader fullPage />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar user={user} logout={logout} />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="flex-grow container mx-auto px-4 py-8"
      >
        {children}
      </motion.main>
      <Footer />
      <Notification />
    </div>
  );
};

export default Layout;