import React, { useEffect } from 'react';
import { FiSend, FiLoader } from 'react-icons/fi';

const Prosesinternasional = () => {
  // Contoh simulasi pindah halaman setelah 3 detik
  useEffect(() => {
    const timer = setTimeout(() => {
      console.log("Transaksi Berhasil!");
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto mt-10 bg-white border border-gray-200 rounded-2xl shadow-sm p-10 min-h-[400px] flex flex-col items-center justify-center">
      
      {/* Header */}
      <div className="flex gap-4 mb-12 self-start">
        <button className="flex items-center gap-2 border border-blue-600 text-blue-600 px-4 py-2 rounded-lg font-bold">
          <FiSend className="rotate-45" /> SEND
        </button>
        <button className="px-8 py-2 bg-blue-50 border border-blue-600 text-gray-800 font-bold rounded-lg">
          Internasional
        </button>
      </div>

      {/* Konten Proses */}
      <div className="text-center animate-pulse">
        <FiLoader className="text-6xl text-blue-600 mx-auto mb-6 animate-spin" />
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Memproses Transaksi</h2>
        <p className="text-gray-500">Mohon tunggu, kami sedang memverifikasi pembayaran Anda...</p>
      </div>

      {/* Progress Bar (Opsional) */}
      <div className="w-full max-w-md bg-gray-100 h-2 rounded-full mt-10 overflow-hidden">
        <div className="bg-blue-600 h-full w-2/3 animate-pulse rounded-full"></div>
      </div>
    </div>
  );
};

export default Prosesinternasional;