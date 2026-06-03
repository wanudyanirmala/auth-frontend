'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/me`, {
      method: 'GET',
      credentials: 'include',
    })
      .then((res) => {
        // PERBAIKAN: Jika respons backend tidak sukses (e.g. 401), langsung lempar ke login
        if (!res.ok) {
          throw new Error('Unauthorized');
        }
        return res.json();
      })
      .then((data) => {
        if (data && data.user) {
          setUser(data.user);
          setLoading(false);
        } else {
          router.replace('/login');
        }
      })
      .catch((err) => {
        console.error('Auth check failed:', err);
        router.replace('/login');
      });
  }, [router]);

  const handleLogout = () => {
    // Gunakan window.location untuk membersihkan session cookies secara hard redirect
    window.location.href = `${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/logout`;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 font-medium">Memverifikasi sesi...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md text-center">
        {user?.photo && (
          <img 
            src={user.photo} 
            alt="foto profil" 
            className="w-20 h-20 rounded-full mx-auto mb-4 border-2 border-indigo-100" 
            referrerPolicy="no-referrer"
          />
        )}
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Selamat datang, {user?.name}!</h1>
        <p className="text-gray-600 mb-6">{user?.email}</p>
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-6 rounded-lg transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}