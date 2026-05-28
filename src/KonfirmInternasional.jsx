import React from 'react';
import { FiSend, FiChevronDown } from 'react-icons/fi';

const Konfirminternasional = () => {
  return (
    <div className="w-full max-w-5xl mx-auto mt-10 bg-white border border-gray-200 rounded-2xl shadow-sm p-10">
      {/* Header */}
      <div className="flex gap-4 mb-10">
        <button className="flex items-center gap-2 border border-blue-600 text-blue-600 px-4 py-2 rounded-lg font-bold">
          <FiSend className="rotate-45" /> SEND
        </button>
        <button className="px-8 py-2 bg-blue-50 border border-blue-600 text-gray-800 font-bold rounded-lg">
          Internasional
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Kolom Kiri: Input */}
        <div className="space-y-6">
          <div className="relative border-2 border-blue-200 rounded-xl p-4 cursor-pointer hover:border-blue-600 transition">
            <label className="text-sm text-gray-600">Mata uang</label>
            <div className="flex justify-between items-center mt-1">
              <p className="font-bold text-gray-800">USD <span className="font-normal">United States Dollar</span></p>
              <FiChevronDown />
            </div>
          </div>

          <div className="relative border-2 border-blue-200 rounded-xl p-4 cursor-pointer hover:border-blue-600 transition">
            <label className="text-sm text-gray-600">Metode Transfer</label>
            <div className="flex justify-between items-center mt-1">
              <p className="font-bold text-gray-800">ACH Transfer (Amerika)</p>
              <FiChevronDown />
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Ringkasan */}
        <div className="border-l-2 border-gray-200 pl-8">
          <h3 className="font-bold text-gray-700 mb-4">Nominal yang diterima</h3>
          <div className="flex justify-between items-center mb-6">
            <p className="font-bold text-xl">🇺🇸 USD</p>
            <p className="font-bold text-2xl">20</p>
          </div>
          
          <div className="space-y-2 text-sm text-gray-600 border-b border-gray-300 pb-4 mb-4">
            <div className="flex justify-between"><span>Kurs</span><span>USD 1 = IDR 17.096</span></div>
            <div className="flex justify-between"><span>Hasil Konversi</span><span>IDR 341.920,00</span></div>
          </div>

          <div className="space-y-2 text-sm text-gray-600 mb-6">
            <div className="flex justify-between"><span>Biaya Komisi</span><span>IDR 15.000,00</span></div>
            <div className="flex justify-between"><span>Biaya transaksi</span><span>IDR 35.000,00</span></div>
            <div className="flex justify-between font-bold text-gray-800"><span>Total Biaya</span><span>IDR 50.000,00</span></div>
          </div>

          <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4 flex justify-between items-center">
            <p className="font-bold text-xl">🇮🇩 IDR</p>
            <p className="font-bold text-xl">392.890,00</p>
          </div>
        </div>
      </div>

      {/* Tombol Konfirmasi */}
      <div className="flex justify-center mt-10">
        <button className="bg-blue-50 border-2 border-blue-600 text-blue-800 px-10 py-3 rounded-full font-bold hover:bg-blue-600 hover:text-white transition">
          Konfirmasi Pembayaran
        </button>
      </div>
    </div>
  );
};

export default Konfirminternasional;