import React, { useState } from 'react';

// Menambahkan props onConfirmNext di parameter utama
const AddWallet = ({ onBack, onLogout, onConfirmNext }) => {
  // State untuk melacak e-wallet mana yang sedang dipilih oleh pengguna
  const [selectedWallet, setSelectedWallet] = useState('');
  
  // State untuk mencatat status interaksi hover pada pilihan wallet
  const [hoveredOption, setHoveredOption] = useState(null);

  // Fungsi untuk menangani aksi ketika tombol Konfirmasi ditekan
  const handleAddWalletSubmit = () => {
    if (!selectedWallet) {
      alert('Silakan pilih salah satu E-Wallet terlebih dahulu!');
      return;
    }
    
    // Alur diarahkan untuk mengeksekusi onConfirmNext dan mengirimkan nama wallet yang dipilih
    if (onConfirmNext) {
      onConfirmNext(selectedWallet);
    }
  };

  // Objek Style CSS - Dipastikan rapi dan bebas dari error string terputus
  const styles = {
    mainContainer: {
      backgroundColor: '#ffffff',
      height: '100vh',
      width: '100vw',
      overflow: 'hidden',
      position: 'absolute',
      top: 0,
      left: 0,
      display: 'flex',
      flexDirection: 'column',
      boxSizing: 'border-box',
      padding: '40px 10%', 
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '40px',
      width: '100%',
    },
    logo: {
      fontSize: '38px', 
      fontWeight: '700',
      color: '#2B6CB0', 
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      letterSpacing: '-0.5px',
    },
    verifiedBadge: {
      fontSize: '32px',
      display: 'inline-flex',
      alignItems: 'center',
    },
    navMenu: {
      display: 'flex',
      gap: '25px',
      alignItems: 'center',
    },
    navItem: {
      background: 'none',
      border: 'none',
      color: '#000000',
      fontWeight: '700',
      fontSize: '15px',
      cursor: 'pointer',
      padding: '4px 0',
    },
    contentCard: {
      border: '1px solid #E2E8F0',
      borderRadius: '24px',
      padding: '50px 60px',
      backgroundColor: '#ffffff',
      boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.05)', 
      display: 'flex',
      flexDirection: 'column',
      width: '100%',
      boxSizing: 'border-box',
    },
    btnAdd: {
      backgroundColor: 'white',
      border: '2px solid #2B6CB0',
      color: '#2B6CB0',
      padding: '8px 28px',
      borderRadius: '20px',
      fontWeight: '700',
      fontSize: '14px',
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '6px',
      marginBottom: '25px',
      alignSelf: 'flex-start',
    },
    plusIcon: {
      fontSize: '16px',
      fontWeight: '700',
      border: '2px solid #2B6CB0',
      borderRadius: '50%',
      width: '18px',
      height: '18px',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: '2px',
    },
    inputContainer: {
      position: 'relative',
      width: '100%',
      marginBottom: '35px',
    },
    walletInput: {
      width: '100%',
      padding: '16px 16px 16px 55px',
      border: '2px solid #4299E1',
      borderRadius: '14px',
      fontSize: '16px',
      color: '#4A5568',
      outline: 'none',
      backgroundColor: '#ffffff',
      boxSizing: 'border-box',
    },
    walletIcon: {
      position: 'absolute',
      left: '20px',
      top: '50%',
      transform: 'translateY(-50%)',
      color: '#4A5568',
      display: 'flex',
      alignItems: 'center',
    },
    walletGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '20px',
      width: '100%',
      marginBottom: '40px', 
    },
    getWalletOptionStyle: (walletName) => {
      const isSelected = selectedWallet === walletName;
      const isHovered = hoveredOption === walletName;
      
      return {
        border: isSelected ? '2.5px solid #2B6CB0' : '1.5px solid #4299E1',
        borderRadius: '14px',
        padding: '25px 15px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '12px',
        cursor: 'pointer',
        backgroundColor: isSelected ? '#eff6ff' : isHovered ? '#f8fafc' : '#ffffff',
        transform: isHovered ? 'translateY(-3px)' : 'translateY(0)',
        boxShadow: isHovered ? '0 6px 15px rgba(0,0,0,0.05)' : 'none',
        transition: 'all 0.2s ease-in-out',
      };
    },
    walletName: {
      fontWeight: '700',
      fontSize: '16px',
    },
    shopeeColor: { color: '#ff4500' },
    gopayColor: { color: '#000000' },
    danaColor: { color: '#0081c9' },
    
    logoBold: {
      backgroundColor: '#FF4500',
      color: 'white',
      padding: '2px 8px',
      borderRadius: '4px',
      fontWeight: '800',
    },
    gopayIcon: {
      width: '24px',
      height: '24px',
      backgroundColor: '#00AED6',
      borderRadius: '50%',
      position: 'relative',
    },
    gopayInnerCircle: {
      position: 'absolute',
      width: '10px',
      height: '10px',
      backgroundColor: 'white',
      borderRadius: '50%',
      top: '7px',
      left: '7px',
    },
    danaLogoText: {
      color: '#0081C9',
      fontStyle: 'italic',
      letterSpacing: '0.5px',
      fontSize: '22px',
      fontWeight: '800',
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
    },
    danaIconCircle: {
      width: '20px',
      height: '20px',
      backgroundColor: '#0081C9',
      borderRadius: '50%',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '12px',
      fontStyle: 'normal',
      fontWeight: 'bold',
    },
    btnKonfirmasi: {
      backgroundColor: '#eff6ff',
      border: '1.5px solid #4299E1',
      color: '#000000',
      padding: '12px 0',
      width: '200px',
      borderRadius: '20px',
      fontWeight: '700',
      fontSize: '14px',
      cursor: 'pointer',
      alignSelf: 'center',
      transition: 'all 0.2s ease-in-out',
      textAlign: 'center'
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
          <button onClick={() => alert('Belum ada notifikasi baru.')} style={styles.navItem}>Notifikasi</button>
          <button onClick={onLogout} style={styles.navItem}>Logout</button>
        </nav>
      </header>

      {/* Card Konten Utama */}
      <main style={styles.contentCard}>
        <button style={styles.btnAdd}>
          <span style={styles.plusIcon}>+</span> ADD
        </button>

        {/* Input Field */}
        <div style={styles.inputContainer}>
          <div style={styles.walletIcon}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <rect x="2" height="16" width="20" y="4" rx="2"></rect>
              <path d="M12 11h4v2h-4z"></path>
            </svg>
          </div>
          <input 
            type="text" 
            placeholder="Add E-Wallet" 
            value={selectedWallet ? selectedWallet : ''} 
            style={styles.walletInput} 
            readOnly 
          />
        </div>

        {/* Grid Pilihan E-Wallet */}
        <div style={styles.walletGrid}>
          
          {/* Shopeepay */}
          <div 
            style={styles.getWalletOptionStyle('Shoopeepay')}
            onClick={() => setSelectedWallet('Shoopeepay')}
            onMouseEnter={() => setHoveredOption('Shoopeepay')}
            onMouseLeave={() => setHoveredOption(null)}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '20px', fontWeight: '700', color: '#ff4500' }}>
              <span style={styles.logoBold}>S</span>
              <span style={{ fontStyle: 'italic', fontWeight: '800' }}>Pay</span>
            </div>
            <div style={{...styles.walletName, ...styles.shopeeColor}}>Shoopeepay</div>
          </div>

          {/* Gopay */}
          <div 
            style={styles.getWalletOptionStyle('Gopay')}
            onClick={() => setSelectedWallet('Gopay')}
            onMouseEnter={() => setHoveredOption('Gopay')}
            onMouseLeave={() => setHoveredOption(null)}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '22px', fontWeight: '800' }}>
              <div style={styles.gopayIcon}>
                <div style={styles.gopayInnerCircle}></div>
              </div>
              <span style={{ letterSpacing: '-1px' }}>gopay</span>
            </div>
            <div style={{...styles.walletName, ...styles.gopayColor}}>Gopay</div>
          </div>

          {/* Dana */}
          <div 
            style={styles.getWalletOptionStyle('Danatopup')}
            onClick={() => setSelectedWallet('Danatopup')}
            onMouseEnter={() => setHoveredOption('Danatopup')}
            onMouseLeave={() => setHoveredOption(null)}
          >
            <div style={styles.danaLogoText}>
              <span style={styles.danaIconCircle}>D</span>
              <span>DANA</span>
            </div>
            <div style={{...styles.walletName, ...styles.danaColor}}>Danatopup</div>
          </div>
        </div>

        {/* Tombol Konfirmasi */}
        <button onClick={handleAddWalletSubmit} style={styles.btnKonfirmasi}>
          Konfirmasi
        </button>
      </main>
    </div>
  );
};

export default AddWallet;