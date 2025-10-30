import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { AuthProvider } from '@/context/AuthContext';
import {NotificationProvider} from '@/context/NotificationContext';
import Loader from '@/components/UI/Loader';
import '@/styles/globals.css';

function MyApp({ Component, pageProps }) {
  const router = useRouter();
  const [navigating, setNavigating] = useState(false);

  useEffect(() => {
    const handleRouteChangeStart = () => setNavigating(true);
    const handleRouteChangeComplete = () => setNavigating(false);
    const handleRouteChangeError = () => setNavigating(false);

    router.events.on('routeChangeStart', handleRouteChangeStart);
    router.events.on('routeChangeComplete', handleRouteChangeComplete);
    router.events.on('routeChangeError', handleRouteChangeError);

    return () => {
      router.events.off('routeChangeStart', handleRouteChangeStart);
      router.events.off('routeChangeComplete', handleRouteChangeComplete);
      router.events.off('routeChangeError', handleRouteChangeError);
    };
  }, [router]);

  return (
    <AuthProvider>
      <NotificationProvider>
      {navigating && <Loader fullPage={true} />}
      <Component {...pageProps} />
      </NotificationProvider>
    </AuthProvider>
  );
}

export default MyApp;