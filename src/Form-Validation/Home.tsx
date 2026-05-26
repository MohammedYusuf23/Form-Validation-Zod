import { useEffect, useState } from 'react';

type User = {
  username: string;
};

export default function Home() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const currentUser = JSON.parse(
      localStorage.getItem('currentUser') || 'null'
    ) as User | null;
    setUser(currentUser);
  }, []);

  return (
    <div>
      <h1>{user ? `Welcome, ${user.username} 👋` : 'Welcome Guest'}</h1>
    </div>
  );
}
