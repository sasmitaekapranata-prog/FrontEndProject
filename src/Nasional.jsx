import React, { useState } from 'react';
import { FiXCircle } from 'react-icons/fi';

const Nasional = () => {
  const [bank, setBank] = useState('');
  const [rekening, setRekening] = useState('');
  const [nominal, setNominal] = useState('');

  return (
    <div className="w-full max-w-4xl mx-auto mt-10 bg-white border border-gray-200 rounded-2xl shadow-sm p-10">
      <h2 className="text-2xl font-bold mb-8">Transfer Nasional</h2>
      
      <div className="space-y-6">
        {/* Input Nama Bank */}
        <div className="relative border-2 border-blue-200 rounded-xl p-4 focus-within:border-blue-600">
          <label className="absolute -top-3 left-4 bg-white px-2 text-sm font-semibold text-gray-600">Nama Bank</label>
          <div className="flex justify-between items-center">
            <input 
              type="text" 
              value={bank} 
              onChange={(e) => setBank(e.target.value)}
              className="w-full text-xl font-bold text-gray-800 outline-none"
              placeholder="Masukkan Nama Bank"
            />
            <FiXCircle className="text-gray-400 cursor-pointer" onClick={() => setBank('')} />
          </div>
        </div>

        {/* Input No Rekening */}
        <div className="relative border-2 border-blue-200 rounded-xl p-4 focus-within:border-blue-600">
          <label className="absolute -top-3 left-4 bg-white px-2 text-sm font-semibold text-gray-600">No. Rekening</label>
          <div className="flex justify-between items-center">
            <input 
              type="text" 
              value={rekening}
              onChange={(e) => setRekening(e.target.value)}
              className="w-full text-xl font-bold text-gray-800 outline-none tracking-widest"
              placeholder="0000 0000 0000"
            />
            <FiXCircle className="text-gray-400 cursor-pointer" onClick={() => setRekening('')} />
          </div>
        </div>

        {/* Input Nominal */}
        <div className="relative border-2 border-blue-200 rounded-xl p-4 focus-within:border-blue-600">
          <label className="absolute -top-3 left-4 bg-white px-2 text-sm font-semibold text-gray-600">Nominal</label>
          <div className="flex justify-between items-center">
            <span className="text-xl font-bold text-gray-800">Rp</span>
            <input 
              type="number" 
              value={nominal}
              onChange={(e) => setNominal(e.target.value)}
              className="w-full text-xl font-bold text-gray-800 outline-none px-2"
              placeholder="0"
            />
            <FiXCircle className="text-gray-400 cursor-pointer" onClick={() => setNominal('')} />
          </div>
        </div>
      </div>

      {/* Tombol Konfirmasi */}
      <div className="flex justify-center mt-12">
        <button className="bg-blue-600 text-white px-10 py-3 rounded-full font-bold hover:bg-blue-700 transition">
          Konfirmasi Pembayaran
        </button>
      </div>
    </div>
  );
};

export default Nasional;