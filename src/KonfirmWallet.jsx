import { useState } from 'preact/hooks';
import KonfirmPin from './KonfirmPin';

export default function KonfirmWallet({ selectedWallet, phoneNumber, nominalTopUp, onBack, onLogout, onConfirmPin }) {
  const [showPin, setShowPin] = useState(false);

  const namaPenerima = 'Angeliqia V G Pardosi'; 
  const nomorTelepon = phoneNumber || '081362267690'; 
  const nominalValue = nominalTopUp || 100000;       
  
  const biayaAdmin = 1000;
  const totalPembayaran = nominalValue + biayaAdmin;

  const formatRupiah = (angka) => {
    return 'Rp' + (angka || 0).toLocaleString('id-ID');
  };

  const renderMiniLogo = () => {
    switch (selectedWallet) {
      case 'Shoopeepay':
        return (
          <div style={styles.walletBadge}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '16px', fontWeight: '800', color: '#ff4500' }}>
              <span style={styles.shopeeIcon}>S</span>
              <span style={{ fontStyle: 'italic', fontWeight: '900', fontFamily: "'Poppins', sans-serif" }}>Pay</span>
            </div>
            <span style={{ color: '#ff4500', fontWeight: '700', fontSize: '16px', fontFamily: "'Poppins', sans-serif" }}>Shoopeepay</span>
          </div>
        );
      case 'Gopay':
        return (
          <div style={styles.walletBadge}>
            <div style={styles.gopayDot}></div>
            <span style={{ color: '#000000', fontWeight: '700', fontSize: '16px', fontFamily: "'Poppins', sans-serif" }}>Gopay</span>
          </div>
        );
      case 'Danatopup':
      default:
        return (
          <div style={styles.walletBadge}>
            <span style={styles.danaDot}>D</span>
            <span style={{ color: '#0081c9', fontWeight: '700', fontSize: '16px', fontFamily: "'Poppins', sans-serif" }}>Danatopup</span>
          </div>
        );
    }
  };

  return (
    <div style={styles.mainContainer}>
      {/* Header / Navbar */}
      <header style={styles.header}>
        <div style={styles.logo}>
          TrustPay.id <span style={styles.verifiedBadge}>🛡️</span>
        </div>
        <nav style={styles.navMenu}>
          <button onClick={onBack} style={styles.navItem}>Home</button>
          <button onClick={() => alert('Tidak ada notifikasi baru.')} style={styles.navItem}>Notifikasi</button>
          <button onClick={onLogout} style={styles.navItem}>Logout</button>
        </nav>
      </header>

      {/* Rincian Ringkasan Pembayaran - Ukuran Rectangle Identik dengan ProsesWallet */}
      <main style={styles.contentCard}>
        {/* Tombol BACK Mini Merapat Ke Kiri Atas */}
        <div style={styles.topBarRow}>
          <button type="button" onClick={onBack} style={styles.btnBackMini}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            BACK
          </button>
        </div>

        {/* Baris Badge Logo dan Nomor Telepon Sejajar */}
        <div style={styles.walletSection}>
          {renderMiniLogo()}
          <span style={styles.phoneSubtitle}>{nomorTelepon}</span>
        </div>

        {/* Area List Detail Data */}
        <div style={styles.detailsContainer}>
          <div style={styles.rowDetail}>
            <span style={styles.labelLeft}>Penerima</span>
            <span style={styles.valueRight}>{namaPenerima}</span>
          </div>

          <div style={styles.rowDetail}>
            <span style={styles.labelLeft}>Nominal</span>
            <span style={styles.valueRight}>{formatRupiah(nominalValue)}</span>
          </div>

          <div style={styles.rowDetail}>
            <span style={styles.labelLeft}>Biaya Admin</span>
            <span style={styles.valueRight}>{formatRupiah(biayaAdmin)}</span>
          </div>

          <div style={styles.rowTotal}>
            <span style={styles.labelTotal}>Total</span>
            <span style={styles.valueTotal}>{formatRupiah(totalPembayaran)}</span>
          </div>
        </div>

        {/* Tombol Eksekusi Pembayaran */}
        <button onClick={() => setShowPin(true)} style={styles.btnBayar}>
          Bayar
        </button>
      </main>

      {/* Pop-up Modal Input PIN */}
      <KonfirmPin 
        isOpen={showPin} 
        onClose={() => setShowPin(false)} 
        onSuccess={() => {
          setShowPin(false);
          if (onConfirmPin) onConfirmPin();
        }}
      />
    </div>
  );
}

const styles = {
  mainContainer: { backgroundColor: '#ffffff', height: '100vh', width: '100vw', overflow: 'hidden', position: 'absolute', top: 0, left: 0, display: 'flex', flexDirection: 'column', boxSizing: 'border-box', padding: '40px 10%', fontFamily: "'Poppins', sans-serif" },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', width: '100%' },
  logo: { fontSize: '38px', fontWeight: '700', color: '#2B6CB0', display: 'flex', alignItems: 'center', gap: '8px', letterSpacing: '-0.5px', fontFamily: "'Poppins', sans-serif" },
  verifiedBadge: { fontSize: '32px' },
  navMenu: { display: 'flex', gap: '25px', alignItems: 'center' },
  navItem: { background: 'none', border: 'none', color: '#000000', fontWeight: '600', fontSize: '15px', cursor: 'pointer', fontFamily: "'Poppins', sans-serif" },
  
  // Menyamakan dimensi ketebalan padding & roundness box luar
  contentCard: { border: '1px solid #E2E8F0', borderRadius: '24px', padding: '45px 60px', backgroundColor: '#ffffff', boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.05)', display: 'flex', flexDirection: 'column', width: '100%', boxSizing: 'border-box' },
  
  topBarRow: { display: 'flex', justifyContent: 'flex-start', width: '100%', marginBottom: '25px' },
  
  // Tombol back kecil konsisten di sisi pojok kiri
  btnBackMini: { backgroundColor: 'white', border: '2px solid #2B6CB0', color: '#2B6CB0', padding: '5px 16px', borderRadius: '18px', fontWeight: '600', fontSize: '11px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px', fontFamily: "'Poppins', sans-serif" },
  
  // Penataan layout e-wallet agar posisinya presisi
  walletSection: { display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '35px' },
  walletBadge: { display: 'inline-flex', alignItems: 'center', gap: '10px', border: '1.5px solid #4299E1', borderRadius: '12px', padding: '10px 20px', backgroundColor: '#ffffff' },
  shopeeIcon: { backgroundColor: '#FF4500', color: 'white', padding: '2px 6px', borderRadius: '4px', fontWeight: '800', fontSize: '12px', fontFamily: "'Poppins', sans-serif" },
  gopayDot: { width: '16px', height: '16px', backgroundColor: '#00AED6', borderRadius: '50%' },
  danaDot: { width: '18px', height: '18px', backgroundColor: '#0081C9', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '11px', fontWeight: 'bold', fontFamily: "'Poppins', sans-serif" },
  phoneSubtitle: { fontSize: '20px', color: '#000000', fontWeight: '700', fontFamily: "'Poppins', sans-serif" },
  
  // Container penampung rincian agar meregang lebar penuh
  detailsContainer: { display: 'flex', flexDirection: 'column', width: '100%', gap: '16px' },
  rowDetail: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' },
  labelLeft: { fontSize: '18px', fontWeight: '500', color: '#000000', fontFamily: "'Poppins', sans-serif" },
  valueRight: { fontSize: '18px', fontWeight: '700', color: '#000000', textAlign: 'right', fontFamily: "'Poppins', sans-serif" },
  
  // Penyetelan baris total agar tetap center di bawah text data rincian
  rowTotal: { display: 'flex', justifyContent: 'center', gap: '40px', alignItems: 'center', marginTop: '45px', marginBottom: '25px', width: '100%' },
  labelTotal: { fontSize: '18px', fontWeight: '600', color: '#000000', fontFamily: "'Poppins', sans-serif" },
  valueTotal: { fontSize: '24px', fontWeight: '800', color: '#000000', fontFamily: "'Poppins', sans-serif" },
  
  // Menyamakan layout tombol eksekusi dengan tombol konfirmasi
  btnBayar: { backgroundColor: '#eff6ff', border: '1.5px solid #4299E1', color: '#000000', padding: '14px 0', width: '260px', borderRadius: '24px', fontWeight: '600', fontSize: '15px', cursor: 'pointer', alignSelf: 'center', fontFamily: "'Poppins', sans-serif" }
};