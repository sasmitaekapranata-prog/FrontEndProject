import React from 'react';

const Insight = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      {/* Header Halaman */}
      <div className="w-full max-w-4xl mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Insight</h2>
      </div>

      {/* Card Utama */}
      <main className="w-full max-w-4xl bg-white border border-gray-200 rounded-2xl shadow-sm p-12">
        <div className="flex flex-col md:flex-row justify-center items-center gap-8 mt-6">
          
          {/* Tombol Pemasukan */}
          <button className="w-full md:w-64 px-8 py-4 border-2 border-blue-600 bg-blue-50 rounded-xl font-bold text-lg text-gray-800 hover:bg-blue-100 transition shadow-sm">
            Pemasukan
          </button>

          {/* Tombol Pengeluaran */}
          <button className="w-full md:w-64 px-8 py-4 border-2 border-blue-600 rounded-xl font-bold text-lg text-gray-800 hover:bg-blue-50 transition shadow-sm">
            Pengeluaran
          </button>
          
        </div>
      </main>
    </div>
  );
};

export default Insight;