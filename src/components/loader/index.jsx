import React from 'react';
import { useSelector } from 'react-redux';

export default function Loader() {
  const { loading } = useSelector((state) => state.loader);

  if (!loading) return null;

  return (
    <div className='fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-[9999]'>
      <div className='relative w-16 h-16'>
        {/* Jelly Box */}
        <div className='absolute top-[-25%] inset-x-0 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-[10%] w-full h-full animate-squareJelly'></div>

        {/* Shadow */}
        {/* <div className='absolute bottom-0 left-1/2 transform -translate-x-1/2 w-3/4 h-3 bg-black rounded-full opacity-20 blur-md animate-shadowPulse'></div> */}
      </div>
    </div>
  );
}
