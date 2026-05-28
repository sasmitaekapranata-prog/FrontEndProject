import { useState } from 'preact/hooks';

// Menerima prop baru 'onAddWallet' dari App.jsx
export function Dashboard({ onLogout, onAddWallet }) {
  // State interaktif untuk hover tombol ADD, SEND, EXCHANGE
  const [hoveredBtn, setHoveredBtn] = useState(null);
  
  // State interaktif untuk mendeteksi klik (Active) tombol
  const [activeBtn, setActiveBtn] = useState(null);
  
  // State privasi untuk menyembunyikan atau menampilkan saldo utama
  const [showBalance, setShowBalance] = useState(true);
  
  // State navigasi tab transaksi / insight yang bisa diklik bergantian
  const [activeTab, setActiveTab] = useState('transaksi');
  
  // State navigasi menu atas (Home, Notifikasi, Logout) yang bisa diklik bergantian
  const [activeNav, setActiveNav] = useState('home');

  // State kondisional untuk membuka atau menutup jendela tampilan profil penuh ala Figma
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Fungsi pengatur logika animasi css-in-js tombol bawah saat disentuh kursor
  const getCardStyle = (btnId) => {
    let baseStyle = { ...styles.glassCard };
    if (hoveredBtn === btnId) {
      baseStyle = {
        ...baseStyle,
        backgroundColor: 'rgba(255, 255, 255, 0.22)',
        transform: 'translateY(-6px)',
        border: '1px solid rgba(255, 255, 255, 0.4)',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)',
      };
    }
    if (activeBtn === btnId) {
      baseStyle = {
        ...baseStyle,
        transform: 'translateY(-2px) scale(0.97)',
        transition: 'all 0.1s ease',
      };
    }
    return baseStyle;
  };

  return (
    <div style={styles.container}>
      
      {/* INJEKSI STYLE CSS GLOBAL SECARA AMAN */}
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      <style>
        {`
          * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Poppins', sans-serif; }
          body, html { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background-color: #ffffff; }
        `}
      </style>

      {/* STRUKTUR UTAMA ROW 1: HEADER BAGIAN ATAS */}
      <header style={styles.header}>
        <div style={styles.leftHeaderGroup}>
          <div style={styles.logoContainer}>
            <span style={styles.logoText}>TrustPay<span style={styles.logoDot}>.id</span></span>
            <span style={{ fontSize: '32px', marginLeft: '5px' }}>🛡️</span>
          </div>
          
          <div 
            style={styles.userGreetingClickable}
            onClick={() => setIsProfileOpen(true)}
            title="Klik untuk melihat profil"
          >
            👤 Hi, Angeliqia!
          </div>
        </div>

        <nav style={styles.navMenu}>
          <span 
            style={activeNav === 'home' ? styles.navItemActive : styles.navItem}
            onClick={() => setActiveNav('home')}
          >
            Home
          </span>
          <span 
            style={activeNav === 'notifikasi' ? styles.navItemActive : styles.navItem}
            onClick={() => setActiveNav('notifikasi')}
          >
            Notifikasi
          </span>
          <span 
            style={activeNav === 'logout' ? styles.navItemActive : styles.navItem}
            onClick={() => {
              setActiveNav('logout');
              if (onLogout) onLogout();
            }}
          >
            Logout
          </span>
        </nav>
      </header>

      {/* STRUKTUR UTAMA ROW 2: SUB-HEADER NAVIGASI HALAMAN */}
      <div style={styles.subHeader}>
        <div style={styles.tabContainer}>
          <button 
            style={activeTab === 'transaksi' ? styles.btnTabActive : styles.btnTabInactive}
            onClick={() => setActiveTab('transaksi')}
          >
            Transaksi
          </button>
          <button 
            style={activeTab === 'insight' ? styles.btnTabActive : styles.btnTabInactive}
            onClick={() => setActiveTab('insight')}
          >
            Insight
          </button>
        </div>
        
        <button style={styles.btnBantuan} onClick={() => alert('Membuka Pusat Bantuan...')}>
          ❓ Pusat Bantuan
        </button>
      </div>

      {/* STRUKTUR UTAMA ROW 3: KONTEN AREA KOTAK GRADASI BIRU */}
      <main style={styles.mainContent}>
        
        {/* BLOK BANNER TEMPAT TOTAL SALDO UTAMA */}
        <div style={styles.glassBanner}>
          <div style={styles.balanceLabel}>Total Saldo</div>
          <div style={styles.balanceRow}>
            <span style={styles.balanceAmount}>
              {showBalance ? 'Rp 14.500.000' : '••••••••••••'}
            </span>
            <button style={styles.eyeButton} onClick={() => setShowBalance(!showBalance)}>
              {showBalance ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                  <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                  <path d="M1 1l22 22" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* BLOK GRID PILIHAN LAYANAN FITUR */}
        <div style={styles.actionGrid}>
          
          {/* SCRIPT PERBAIKAN: onClick sekarang memicu fungsi onAddWallet untuk masuk ke halaman AddWallet.jsx */}
          <div 
            style={getCardStyle('add')} 
            onMouseEnter={() => setHoveredBtn('add')} 
            onMouseLeave={() => setHoveredBtn(null)}
            onMouseDown={() => setActiveBtn('add')}
            onMouseUp={() => setActiveBtn(null)}
            onClick={() => { if (onAddWallet) onAddWallet(); }}
          >
            <div style={styles.iconCircle}>＋</div>
            <div style={styles.actionText}>ADD</div>
          </div>

          <div 
            style={getCardStyle('send')} 
            onMouseEnter={() => setHoveredBtn('send')} 
            onMouseLeave={() => setHoveredBtn(null)}
            onMouseDown={() => setActiveBtn('send')}
            onMouseUp={() => setActiveBtn(null)}
            onClick={() => alert('Membuka Menu Send...')}
          >
            <div style={styles.iconSend}>▶</div>
            <div style={styles.actionText}>SEND</div>
          </div>

          <div 
            style={getCardStyle('exchange')} 
            onMouseEnter={() => setHoveredBtn('exchange')} 
            onMouseLeave={() => setHoveredBtn(null)}
            onMouseDown={() => setActiveBtn('exchange')}
            onMouseUp={() => setActiveBtn(null)}
            onClick={() => alert('Membuka Menu Exchange...')}
          >
            <div style={styles.iconExchange}>⇅</div>
            <div style={styles.actionText}>EXCHANGE</div>
          </div>

        </div>
      </main>

      {/* RENDER HALAMAN PROFIL FULL SCREEN OVERLAY */}
      {isProfileOpen && (
        <div style={styles.figmaOverlay}>
          <div style={styles.figmaWhiteCard}>
            <p style={styles.figmaWelcomeText}>Halo, selamat datang!</p>
            <h1 style={styles.figmaProfileName}>Angeliqia V.G pardosi</h1>
            <div style={styles.figmaAvatarContainer}>
              <svg width="90" height="90" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <h3 style={styles.figmaSaldoLabel}>Saldo TrustPay</h3>
            <div style={styles.figmaSaldoBox}>Rp 100.000.000,00</div>
            <button style={styles.figmaBtnKembali} onClick={() => setIsProfileOpen(false)}>Kembali</button>
          </div>
        </div>
      )}

    </div>
  );
}

const styles = {
  container: {
    backgroundColor: '#ffffff',
    height: '100vh',
    width: '100vw',
    overflow: 'hidden',
    position: 'absolute',
    top: 0,
    left: 0,
    display: 'flex',
    flexDirection: 'column',
    padding: '40px 10%',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '20px',
    width: '100%',
  },
  leftHeaderGroup: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  logoText: { fontSize: '38px', fontWeight: '700', color: '#1e40af', letterSpacing: '-0.5px' },
  logoDot: { color: '#3b82f6' },
  userGreetingClickable: {
    fontSize: '15px',
    fontWeight: '600',
    color: '#1e40af',
    marginTop: '6px',
    cursor: 'pointer',
    textAlign: 'left',
  },
  navMenu: { display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '30px', marginTop: '15px' },
  navItemActive: { fontSize: '15px', fontWeight: '700', color: '#1d4ed8', cursor: 'pointer', borderBottom: '2px solid #1d4ed8', paddingBottom: '4px' },
  navItem: { fontSize: '15px', fontWeight: '700', color: '#000000', cursor: 'pointer', paddingBottom: '4px', borderBottom: '2px solid transparent' },
  subHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', width: '100%' },
  tabContainer: { display: 'flex', gap: '15px' },
  btnTabActive: { backgroundColor: 'transparent', color: '#1e40af', border: '2px solid #1e40af', borderRadius: '20px', padding: '8px 25px', fontSize: '14px', fontWeight: '700', cursor: 'pointer' },
  btnTabInactive: { backgroundColor: 'transparent', color: '#1e40af', border: '2px solid #1e40af', borderRadius: '20px', padding: '8px 25px', fontSize: '14px', fontWeight: '700', opacity: 0.4, cursor: 'pointer' },
  btnBantuan: { backgroundColor: '#0a2ee2', color: '#ffffff', border: 'none', borderRadius: '20px', padding: '8px 18px', fontSize: '11px', fontWeight: '600', cursor: 'pointer' },
  mainContent: {
    background: 'linear-gradient(135deg, #7da7f9 0%, #4a7ff6 40%, #3562df 100%)',
    borderRadius: '20px',
    padding: '35px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: '25px',
    flex: 1,
    width: '100%',
    marginBottom: '40px',
  },
  glassBanner: {
    height: '110px',
    background: 'rgba(255, 255, 255, 0.15)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    borderRadius: '16px',
    border: '1px solid rgba(255, 255, 255, 0.25)',
    padding: '20px 30px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start', 
    width: '100%',
  },
  balanceLabel: { color: 'rgba(255, 255, 255, 0.85)', fontSize: '14px', fontWeight: '600', marginBottom: '4px', textAlign: 'left' },
  balanceRow: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' },
  balanceAmount: { color: '#ffffff', fontSize: '32px', fontWeight: '700', textAlign: 'left' },
  eyeButton: { background: 'transparent', border: 'none', width: '36px', height: '36px', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer' },
  
  actionGrid: { display: 'flex', justifyContent: 'space-between', alignItems: 'stretch', gap: '20px', width: '100%', flex: 1, minHeight: '220px' },
  
  glassCard: {
    flex: 1,
    background: 'rgba(255, 255, 255, 0.12)',
    backdropFilter: 'blur(12px)',
    borderRadius: '16px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center', 
    alignItems: 'center',
    gap: '12px',
    color: '#ffffff',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  iconCircle: { width: '65px', height: '65px', border: '2px solid #ffffff', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '28px' },
  iconSend: { fontSize: '42px' },
  iconExchange: { fontSize: '42px' },
  actionText: { fontSize: '16px', fontWeight: '700' },

  figmaOverlay: { position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: '#000000', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 20000 },
  figmaWhiteCard: { backgroundColor: '#ffffff', width: '90%', maxWidth: '880px', borderRadius: '16px', padding: '60px 40px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' },
  figmaWelcomeText: { color: '#1d4ed8', fontSize: '15px', fontWeight: '700', margin: '0 0 8px 0' },
  figmaProfileName: { color: '#000000', fontSize: '32px', fontWeight: '800', margin: '0 0 35px 0' },
  figmaAvatarContainer: { width: '130px', height: '130px', borderRadius: '50%', border: '2px solid #3b82f6', display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '35px' },
  figmaSaldoLabel: { color: '#000000', fontSize: '20px', fontWeight: '600', margin: '0 0 15px 0' },
  figmaSaldoBox: { backgroundColor: '#e0efff', color: '#000000', fontSize: '22px', fontWeight: '700', padding: '12px 50px', borderRadius: '25px', marginBottom: '45px', display: 'inline-block' },
  figmaBtnKembali: { backgroundColor: '#001be2', color: '#ffffff', border: 'none', borderRadius: '12px', width: '100%', maxWidth: '320px', padding: '15px 0', fontSize: '18px', fontWeight: '700', cursor: 'pointer' },
};