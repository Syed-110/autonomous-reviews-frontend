import React from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setUser } from '../../redux/userSlice';
import { setLoading } from '../../redux/loaderSlice';

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = () => {
    dispatch(setLoading(true));

    // Simulate login delay (replace with API call later)
    setTimeout(() => {
      dispatch(setUser({ name: 'John Doe', token: 'mock-token' }));
      dispatch(setLoading(false));
      navigate('/dashboard');
    }, 2000);
  };

  return (
    <div className='flex flex-col items-center justify-center min-h-screen'>
      <div className='bg-white text-gray-800 p-8 rounded-2xl shadow-2xl w-80 text-center'>
        <h2 className='text-2xl font-bold mb-6 text-indigo-600'>
          Welcome Back
        </h2>
        <input
          type='text'
          placeholder='Username'
          className='border border-gray-300 p-2 w-full rounded mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-400'
        />
        <input
          type='password'
          placeholder='Password'
          className='border border-gray-300 p-2 w-full rounded mb-6 focus:outline-none focus:ring-2 focus:ring-indigo-400'
        />
        <button
          onClick={handleLogin}
          className='w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-2 rounded-lg hover:from-purple-600 hover:to-indigo-500 transition-all'
        >
          Login
        </button>
      </div>
    </div>
  );
}
