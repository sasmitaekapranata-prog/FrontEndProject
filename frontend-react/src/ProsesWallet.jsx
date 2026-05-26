import { useState } from 'preact/hooks';
import KonfirmWallet from './KonfirmWallet'; // Memastikan file KonfirmWallet diimpor

export default function ProsesWallet({ selectedWallet, onBack, onLogout, onPaymentSuccess }) {
  // State untuk menangani perpindahan halaman internal
  const [isConfirmed, setIsConfirmed] = useState(false);

  // State untuk menyimpan data inputan form
  const [phoneNumber, setPhoneNumber] = useState('');
  const [nominal, setNominal] = useState('');

  // Fungsi untuk membersihkan nilai input field (tombol X)
  const clearField = (field) => {
    if (field === 'phone') setPhoneNumber('');
    if (field === 'nominal') setNominal('');
  };

  // Fungsi penanganan saat tombol Konfirmasi Pembayaran ditekan
  const handlePaymentSubmit = () => {
    if (!phoneNumber.trim() || !nominal.trim()) {
      alert('Harap isi nomor telepon dan nominal top up terlebih dahulu!');
      return;
    }

    // Menghilangkan karakter non-angka dan validasi minimum nominal top up
    const numericNominal = parseInt(nominal.replace(/[^0-9]/g, ''), 10);
    if (isNaN(numericNominal) || numericNominal < 20000) {
      alert('Minimal top up adalah Rp 20.000');
      return;
    }

    // LANGSUNG DIHUBUNGKAN: Mengubah state menjadi true agar merender halaman KonfirmWallet
    setIsConfirmed(true);
  };

  // JIKA TOMBOL DI TEKAN, RENDER HALAMAN KONFIRMWALLET LANGSUNG DENGAN DATA DINAMIS
  if (isConfirmed) {
    return (
      <KonfirmWallet
        selectedWallet={selectedWallet}
        phoneNumber={phoneNumber}
        nominalTopUp={parseInt(nominal.replace(/[^0-9]/g, ''), 10)}
        onBack={() => setIsConfirmed(false)} // Kembali ke form input jika klik tombol kembali/home
        onLogout={onLogout}
        onFinishPayment={() => {
          if (onPaymentSuccess) onPaymentSuccess();
        }}
      />
    );
  }

  // Tampilan Logo E-Wallet Dinamis
  const renderSelectedWalletLogo = () => {
    switch (selectedWallet) {
      case 'Shoopeepay':
        return (
          <div style={styles.walletBadge}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '18px', fontWeight: '700', color: '#ff4500' }}>
              <span style={styles.shopeeLogoBold}>S</span>
              <span style={{ fontStyle: 'italic', fontWeight: '800' }}>Pay</span>
            </div>
            <span style={{ color: '#ff4500', fontWeight: '700', fontSize: '16px' }}>Shoopeepay</span>
          </div>
        );
      case 'Gopay':
        return (
          <div style={styles.walletBadge}>
            <div style={styles.gopayIcon}>
              <div style={styles.gopayInnerCircle}></div>
            </div>
            <span style={{ color: '#000000', fontWeight: '800', fontSize: '16px', letterSpacing: '-0.5px' }}>gopay Gopay</span>
          </div>
        );
      case 'Danatopup':
      default:
        return (
          <div style={styles.walletBadge}>
            <div style={styles.danaLogoText}>
              <span style={styles.danaIconCircle}>D</span>
              <span>DANA</span>
            </div>
            <span style={{ color: '#0081c9', fontWeight: '700', fontSize: '16px' }}>Danatopup</span>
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
          <button onClick={() => onBack()} style={styles.navItem}>Home</button>
          <button onClick={() => alert('Belum ada notifikasi baru.')} style={styles.navItem}>Notifikasi</button>
          <button onClick={onLogout} style={styles.navItem}>Logout</button>
        </nav>
      </header>

      {/* Main Form Content */}
      <main style={styles.contentCard}>
        <button onClick={onBack} style={styles.btnAddHeader}>
          <span style={styles.plusIcon}>+</span> ADD
        </button>

        {/* Badge E-Wallet Terpilih Dinamis */}
        {renderSelectedWalletLogo()}

        {/* Input No. Telepon */}
        <div style={styles.formGroup}>
          <span style={styles.floatingLabel}>No.Telepon</span>
          <input 
            type="text" 
            value={phoneNumber} 
            onInput={(e) => setPhoneNumber(e.target.value)}
            style={styles.inputBox} 
          />
          {phoneNumber && (
            <button onClick={() => clearField('phone')} style={styles.clearButton}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#718096" strokeWidth="2.5">
                <circle cx="12" cy="12" r="10" fill="#E2E8F0" stroke="none"></circle>
                <path d="M15 9l-6 6M9 9l6 6"></path>
              </svg>
            </button>
          )}
        </div>

        {/* Input Nominal */}
        <div style={styles.formGroup}>
          <span style={styles.labelHint}>Minima top up Rp 20.000</span>
          <div style={{ position: 'relative', width: '100%' }}>
            <span style={styles.floatingLabel}>Nominal</span>
            <input 
              type="text" 
              value={nominal} 
              onInput={(e) => setNominal(e.target.value)}
              style={styles.inputBox} 
            />
            {nominal && (
              <button onClick={() => clearField('nominal')} style={styles.clearButton}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#718096" strokeWidth="2.5">
                  <circle cx="12" cy="12" r="10" fill="#E2E8F0" stroke="none"></circle>
                  <path d="M15 9l-6 6M9 9l6 6"></path>
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Tombol Konfirmasi Pembayaran */}
        <button onClick={handlePaymentSubmit} style={styles.btnPembayaran}>
          Konfirmasi Pembayaran
        </button>
      </main>
    </div>
  );
}

const styles = {
  mainContainer: { backgroundColor: '#ffffff', height: '100vh', width: '100vw', overflow: 'hidden', position: 'absolute', top: 0, left: 0, display: 'flex', flexDirection: 'column', boxSizing: 'border-box', padding: '40px 10%' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', width: '100%' },
  logo: { fontSize: '38px', fontWeight: '700', color: '#2B6CB0', display: 'flex', alignItems: 'center', gap: '8px', letterSpacing: '-0.5px' },
  verifiedBadge: { fontSize: '32px', display: 'inline-flex', alignItems: 'center' },
  navMenu: { display: 'flex', gap: '25px', alignItems: 'center' },
  navItem: { background: 'none', border: 'none', color: '#000000', fontWeight: '700', fontSize: '15px', cursor: 'pointer', padding: '4px 0' },
  contentCard: { border: '1px solid #E2E8F0', borderRadius: '14px', padding: '50px 60px', backgroundColor: '#ffffff', boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.05)', display: 'flex', flexDirection: 'column', width: '100%', boxSizing: 'border-box' },
  btnAddHeader: { backgroundColor: 'white', border: '2px solid #2B6CB0', color: '#2B6CB0', padding: '8px 28px', borderRadius: '20px', fontWeight: '700', fontSize: '14px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginBottom: '25px', alignSelf: 'flex-start' },
  plusIcon: { fontSize: '16px', fontWeight: '700', border: '2px solid #2B6CB0', borderRadius: '50%', width: '18px', height: '18px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginRight: '2px' },
  walletBadge: { display: 'inline-flex', alignItems: 'center', gap: '12px', border: '1.5px solid #4299E1', borderRadius: '12px', padding: '10px 24px', alignSelf: 'flex-start', marginBottom: '30px' },
  shopeeLogoBold: { backgroundColor: '#FF4500', color: 'white', padding: '2px 8px', borderRadius: '4px', fontWeight: '800' },
  gopayIcon: { width: '22px', height: '22px', backgroundColor: '#00AED6', borderRadius: '50%', position: 'relative' },
  gopayInnerCircle: { position: 'absolute', width: '8px', height: '8px', backgroundColor: 'white', borderRadius: '50%', top: '7px', left: '7px' },
  danaLogoText: { color: '#0081C9', fontStyle: 'italic', letterSpacing: '0.5px', fontSize: '18px', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '4px' },
  danaIconCircle: { width: '18px', height: '18px', backgroundColor: '#0081C9', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '11px', fontStyle: 'normal', fontWeight: 'bold' },
  formGroup: { position: 'relative', display: 'flex', flexDirection: 'column', width: '100%', marginBottom: '25px' },
  labelHint: { fontSize: '11px', color: '#A0AEC0', fontWeight: '600', marginBottom: '4px', alignSelf: 'flex-start' },
  inputBox: { width: '100%', padding: '30px 50px 14px 24px', border: '2px solid #4299E1', borderRadius: '14px', fontSize: '18px', fontWeight: '700', color: '#000000', outline: 'none', backgroundColor: '#ffffff', boxSizing: 'border-box' },
  floatingLabel: { position: 'absolute', left: '24px', top: '12px', fontSize: '13px', color: '#718096', fontWeight: '600' },
  clearButton: { position: 'absolute', right: '24px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center', zIndex: 10 },
  btnPembayaran: { backgroundColor: '#eff6ff', border: '1.5px solid #4299E1', color: '#000000', padding: '12px 0', width: '240px', borderRadius: '24px', fontWeight: '700', fontSize: '14px', cursor: 'pointer', alignSelf: 'center', marginTop: '15px', transition: 'all 0.2s' }
};