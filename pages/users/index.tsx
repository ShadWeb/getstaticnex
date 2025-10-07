// pages/users/index.tsx
import {  useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';

interface User {
  email: string;
  id: string;
  username: string;
  age: number;
}

function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
    const ruter=useRouter()

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const res = await fetch("/api/users");
        
        if (!res.ok) {
          throw new Error(`خطا در دریافت اطلاعات: ${res.status}`);
        }
        
        const data: User[] = await res.json();
        setUsers(data);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'خطای ناشناخته رخ داده است';
        setError(errorMessage);
        console.error("Error fetching users:", err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div dir='rtl' className='container'>
        <div className="flex justify-center items-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <span className="mr-3">در حال بارگذاری...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div dir='rtl' className='container'>
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <strong>خطا: </strong>
          {error}
        </div>
      </div>
    );
  }

  return (
    <div dir='rtl' className='container mx-auto px-4 py-8'>
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-4">
          <h1 className='text-2xl font-bold text-white'>لیست کاربران</h1>
        </div>
        
        <div className="p-6">
          {users.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              کاربری یافت نشد
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      ایدی
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      کاربر
                    </th>
                     <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      ایمیل
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      سن
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {users.map((user, index) => (
                    <tr 
                      key={index}
                      className="hover:bg-gray-50 transition-colors duration-200" 
                       onClick={()=>ruter.push(`/users/${user.id}`)}
                    >
                       <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {user.id}
                      </td> 
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {user.username}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {user.email} ایمیل   
                      </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {user.age} سال
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Users;