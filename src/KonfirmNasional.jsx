import React from 'react';
import { FiSend } from 'react-icons/fi';

const Konfirmnasional = () => {
  return (
    <div className="w-full max-w-4xl mx-auto mt-10 bg-white border border-gray-200 rounded-2xl shadow-sm p-10">
      {/* Header */}
      <div className="flex gap-4 mb-8">
        <button className="flex items-center gap-2 border border-blue-600 text-blue-600 px-4 py-2 rounded-lg font-bold">
          <FiSend className="rotate-45" /> SEND
        </button>
        <button className="px-8 py-2 bg-blue-50 border border-blue-600 text-gray-800 font-bold rounded-lg">
          Nasional
        </button>
      </div>

      <h2 className="text-xl font-bold mb-6">Konfirmasi Pembayaran</h2>

      {/* Profil Penerima */}
      <div className="flex items-center gap-4 mb-8">
        <div className="w-16 h-16 bg-blue-100 border-2 border-blue-600 rounded-full flex items-center justify-center text-blue-700 font-bold text-xl">
          AP
        </div>
        <div>
          <p className="text-lg font-bold">Angeliqia V G Pardosi</p>
          <p className="text-gray-600">Bank Mandiri - 123456789123456</p>
        </div>
      </div>

      {/* Rincian Biaya */}
      <div className="space-y-3 mb-8">
        <div className="flex justify-between text-gray-700">
          <span>Nominal</span>
          <span className="font-semibold">Rp100.000</span>
        </div>
        <div className="flex justify-between text-gray-700">
          <span>Biaya Admin</span>
          <span className="font-semibold">Rp1.000</span>
        </div>
      </div>

      {/* Sumber Dana */}
      <div className="mb-8">
        <p className="mb-2">Tabungan asal</p>
        <div className="border-2 border-blue-200 rounded-xl p-4">
          <p className="font-bold">Tabungan TrustPay.Id - 081262267690</p>
          <p className="text-sm">Rp100.000.000</p>
        </div>
      </div>

      {/* Total & Tombol Bayar */}
      <div className="flex justify-between items-center mb-8">
        <span className="text-2xl font-bold">Total</span>
        <span className="text-2xl font-bold">Rp101.000</span>
      </div>

      <div className="flex justify-center">
        <button className="bg-blue-50 border-2 border-blue-600 text-blue-800 px-16 py-3 rounded-full font-bold hover:bg-blue-600 hover:text-white transition">
          Bayar
        </button>
      </div>
    </div>
  );
};

export default Konfirmnasional;