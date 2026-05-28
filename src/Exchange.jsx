import React, { useState } from 'react';
import { FiRefreshCw, FiChevronDown, FiArrowRightLeft } from 'react-icons/fi';

const Exchange = () => {
  const [jumlah, setJumlah] = useState('1.000.000');

  return (
    <div className="w-full max-w-5xl mx-auto mt-10 bg-white border border-gray-200 rounded-2xl shadow-sm p-10">
      {/* Header */}
      <button className="flex items-center gap-2 border border-blue-600 text-blue-600 px-4 py-2 rounded-lg font-bold mb-10">
        <FiRefreshCw /> EXCHANGE
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Kolom Kiri: Input */}
        <div className="space-y-6">
          <div className="border-2 border-blue-200 rounded-xl p-4 cursor-pointer hover:border-blue-600 transition">
            <label className="text-sm text-gray-600">Mata uang Asal</label>
            <div className="flex justify-between items-center mt-1">
              <p className="font-bold text-gray-800">IDR <span className="font-normal">(Rupiah)</span></p>
              <FiChevronDown />
            </div>
          </div>

          <div className="border-2 border-blue-200 rounded-xl p-4 cursor-pointer hover:border-blue-600 transition">
            <label className="text-sm text-gray-600">Mata Uang Tujuan</label>
            <div className="flex justify-between items-center mt-1">
              <p className="font-bold text-gray-800">USD <span className="font-normal">(Dollar)</span></p>
              <FiChevronDown />
            </div>
          </div>

          <div className="border-2 border-blue-200 rounded-xl p-4 focus-within:border-blue-600">
            <label className="text-sm text-gray-600">Nominal Tukar</label>
            <input 
              type="text" 
              value={jumlah}
              onChange={(e) => setJumlah(e.target.value)}
              className="w-full font-bold text-gray-800 outline-none mt-1"
            />
          </div>
        </div>

        {/* Kolom Kanan: Hasil Konversi */}
        <div className="flex flex-col items-center border-l-2 border-gray-200 pl-8">
          <div className="flex items-center gap-8 text-2xl font-bold mb-6">
            <div className="flex flex-col items-center">
              <span>🇮🇩 IDR</span>
            </div>
            <FiArrowRightLeft className="text-gray-400" />
            <div className="flex flex-col items-center">
              <span>🇺🇸 USD</span>
            </div>
          </div>
          
          <div className="text-center space-y-2 text-gray-600">
            <p>Kurs</p>
            <p className="font-bold text-gray-800">USD 1 = IDR 17.096</p>
            <p>Hasil Konversi</p>
            <p className="font-bold text-gray-800">USD 57,53</p>
          </div>
        </div>
      </div>

      {/* Tombol Selesai */}
      <div className="flex justify-center mt-12">
        <button className="bg-blue-50 border-2 border-blue-600 text-blue-800 px-20 py-3 rounded-full font-bold hover:bg-blue-600 hover:text-white transition">
          Selesai
        </button>
      </div>
    </div>
  );
};

export default Exchange;