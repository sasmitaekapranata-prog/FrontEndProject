import React from 'react';
import { FiPlusCircle, FiSend } from 'react-icons/fi';

const Notifikasi = () => {
  // Data dummy untuk daftar notifikasi
  const notifikasiData = [
    { id: 1, type: 'plus', title: 'ShopeePay - Angeliqia V.G Pardosi', amount: '- Rp 101.000' },
    { id: 2, type: 'send', title: 'Bank Mandiri - Angeliqia V.G Pardosi', amount: '- Rp 101.000' },
    { id: 3, type: 'send', title: 'Exchange USD - Angeliqia V.G Pardosi', amount: 'IDR 1.015.000,00' },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto mt-10 p-6">
      {/* Header Halaman */}
      <h2 className="text-2xl font-bold text-gray-800 mb-8">Notifikasi</h2>

      {/* Kontainer Daftar Notifikasi */}
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 space-y-4">
        {notifikasiData.map((item) => (
          <div key={item.id} className="flex items-center justify-between p-4 border border-blue-100 rounded-xl bg-blue-50/50 hover:bg-blue-50 transition">
            <div className="flex items-center gap-4">
              {/* Ikon Dinamis */}
              <div className="text-2xl text-gray-700">
                {item.type === 'plus' ? <FiPlusCircle /> : <FiSend />}
              </div>
              <span className="font-semibold text-gray-800 text-lg">{item.title}</span>
            </div>
            <span className="font-bold text-gray-800 text-lg">{item.amount}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifikasi;