import React, { useState } from 'react';
import { FiSend, FiChevronDown, FiSearch } from 'react-icons/fi';

const Internasional = () => {
  const [mataUang, setMataUang] = useState('');

  return (
    <div className="w-full max-w-4xl mx-auto mt-10 bg-white border border-gray-200 rounded-2xl shadow-sm p-10">
      {/* Header */}
      <div className="flex gap-4 mb-12">
        <button className="flex items-center gap-2 border border-blue-600 text-blue-600 px-4 py-2 rounded-lg font-bold">
          <FiSend className="rotate-45" /> SEND
        </button>
        <button className="px-8 py-2 bg-blue-50 border border-blue-600 text-gray-800 font-bold rounded-lg">
          Internasional
        </button>
      </div>

      {/* Main Content */}
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-8">Pilih Mata Uang</h2>

        {/* Search Dropdown */}
        <div className="relative w-full max-w-2xl mx-auto">
          <div className="flex items-center border-2 border-blue-200 rounded-xl p-4 bg-gray-50 focus-within:border-blue-600 transition">
            <FiSearch className="text-gray-500 mr-3 text-xl" />
            <input 
              type="text" 
              value={mataUang}
              onChange={(e) => setMataUang(e.target.value)}
              placeholder="Cari Mata Uang"
              className="w-full bg-transparent outline-none text-lg text-gray-800 placeholder-gray-500"
            />
            <FiChevronDown className="text-gray-500 text-xl" />
          </div>
        </div>

        {/* Tombol Lanjut */}
        <div className="mt-12">
          <button className="bg-blue-50 border-2 border-blue-600 text-blue-800 px-20 py-3 rounded-full font-bold hover:bg-blue-600 hover:text-white transition shadow-sm">
            Lanjut
          </button>
        </div>
      </div>
    </div>
  );
};

export default Internasional;