import React from 'react';

const Send = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center">
      {/* Navbar */}
      <nav className="w-full p-6 flex justify-between items-center max-w-5xl">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold text-blue-700">TrustPay.Id</h1>
          <span className="text-blue-500">✔</span>
        </div>
        <div className="flex gap-6 font-semibold text-gray-700">
          <a href="#" className="hover:text-blue-600">Home</a>
          <a href="#" className="hover:text-blue-600">Notifikasi</a>
          <a href="#" className="hover:text-blue-600">Logout</a>
        </div>
      </nav>

      {/* Main Container */}
      <main className="w-full max-w-3xl mt-10 bg-white border border-gray-200 rounded-lg shadow-sm p-12">
        {/* Send Button Header */}
        <button className="flex items-center gap-2 border border-blue-600 text-blue-600 px-4 py-2 rounded-lg font-bold hover:bg-blue-50 transition">
          <span className="text-lg">✈</span> SEND
        </button>

        {/* Title */}
        <h2 className="text-3xl font-bold text-center my-8">Transfer ke Penerima Baru</h2>

        {/* Option Buttons */}
        <div className="flex justify-center gap-8 mt-12">
          <button className="px-16 py-3 border-2 border-blue-600 bg-blue-50 rounded-lg font-semibold text-lg text-gray-800">
            Nasional
          </button>
          <button className="px-16 py-3 border-2 border-blue-600 rounded-lg font-semibold text-lg text-gray-800 hover:bg-gray-50 transition">
            Internasional
          </button>
        </div>
      </main>
    </div>
  );
};

export default Send;