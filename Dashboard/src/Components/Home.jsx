import { useEffect, useState } from 'react';
import Dashboard from './Dashboard.jsx';
import TopBar from './TopBar.jsx';
import { ClientServer } from '../ClientServer';

const getLoginUrl = () =>
  (import.meta.env && import.meta.env.VITE_LOGIN_URL) ||
  "https://stock-trading-nwil.vercel.app/login";

export default function Home() {
  const [user, setUser] = useState(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    let isMounted = true;
    const getLoggedInUser = async () => {
      try {
        const res = await ClientServer.get("/me");
        if (isMounted) {
          setUser(res.data?.user || null);
        }
      } catch (error) {
        if (error.response?.status === 401) {
          window.location.href = getLoginUrl();
          return;
        }
        if (isMounted) {
          setAuthError("Unable to verify session. Please try refreshing.");
        }
      } finally {
        if (isMounted) {
          setAuthChecking(false);
        }
      }
    };

    getLoggedInUser();
    return () => {
      isMounted = false;
    };
  }, []);

  if (authChecking) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        Loading dashboard...
      </div>
    );
  }

  if (authError) {
    return (
      <div style={{ padding: "2rem", textAlign: "center", color: "#d9534f" }}>
        <p>{authError}</p>
      </div>
    );
  }

  return (
    <div>
      <TopBar user={user} />
      <Dashboard />
    </div>
  );
}
