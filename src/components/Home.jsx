import React, { useEffect, useState } from 'react';

export default function Home({ api, token, user }) {
  const [message, setMessage] = useState('Loading...');
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await fetch(api('/home'), {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to load');
        if (mounted) setMessage(data.message || 'Welcome');
      } catch (err) {
        if (mounted) setMessage(err.message);
      }
    })();
    return () => { mounted = false; };
  }, [api, token]);

  return (
    <div className="card">
      <h2>Home</h2>
      <p><strong>User:</strong> {user?.name} ({user?.email})</p>
      <p>{message}</p>
    </div>
  );
}
