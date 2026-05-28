import { useState } from 'preact/hooks';
import { Daftar } from './Daftar';
import { Pin } from './Pin';
import { Masuk } from './Masuk';
import { Dashboard } from './Dashboard'; 
import AddWallet from './AddWallet';
import ProsesWallet from './ProsesWallet';
import { Send } from './Send'; 

export function App() {
  const [page, setPage] = useState('sende3');
  const [selectedWalletData, setSelectedWalletData] = useState('');

  // NAVIGASI HALAMAN
  if (page === 'daftar') {
    return <Daftar onBack={() => setPage('welcome')} onNext={() => setPage('pin')} />;
  }

  if (page === 'pin') {
    return (
      <Pin 
        onBack={() => setPage('daftar')} 
        onFinish={() => { 
          alert('Pendaftaran Akun Berhasil!'); 
          setPage('dashboard'); 
        }} 
      />
    );
  }

  if (page === 'masuk') {
    return <Masuk onBack={() => setPage('welcome')} onLoginSuccess={() => setPage('dashboard')} />;
  }

  if (page === 'dashboard') {
    return (
      <Dashboard 
        onLogout={() => setPage('welcome')} 
        onAddWallet={() => setPage('Addwallet')}
        onSend={() => setPage('send')}
      />
    );
  }

  if (page === 'dashboard') {
    return (
      <Dashboard 
        onLogout={() => setPage('welcome')} 
        onAddWallet={() => setPage('Addwallet')}
        onSend={() => setPage('send')} // INI AKAN LANGSUNG MENGUBAH HALAMAN
      />
    );
  }

  if (page === 'send') {
    return (
      <Send 
        onBack={() => setPage('dashboard')}
        onLogout={() => setPage('welcome')}
      />
    );
  }if (page === 'dashboard') {
    return (
      <Dashboard 
        onLogout={() => setPage('welcome')} 
        onAddWallet={() => setPage('Addwallet')}
        onSend={() => setPage('send')} // INI AKAN LANGSUNG MENGUBAH HALAMAN
      />
    );
  }

  if (page === 'send') {
    return (
      <Send 
        onBack={() => setPage('dashboard')}
        onLogout={() => setPage('welcome')}
      />
    );
  }

  if (page === 'Addwallet') {
    return (
      <div style={{ 
        backgroundColor: '#000000', 
        minHeight: '100vh', 
        width: '100vw',
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        padding: '20px',
        boxSizing: 'border-box',
        position: 'absolute',
        top: 0,
        left: 0
      }}>
        <AddWallet 
          onBack={() => setPage('dashboard')} 
          onLogout={() => setPage('welcome')} 
          onConfirmNext={(walletName) => {
            setSelectedWalletData(walletName);
            setPage('proseswallet'); 
          }}
        />
      </div>
    );
  }

  if (page === 'proseswallet') {
    return (
      <ProsesWallet 
        selectedWallet={selectedWalletData}
        onBack={() => setPage('Addwallet')}
        onLogout={() => setPage('welcome')}
        onPaymentSuccess={() => setPage('dashboard')}
      />
    );
  }

  // Tampilan Default: Welcome Landing Page
  return (
    <div style={styles.welcomeContainer}>
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Poppins', sans-serif; }
        body, html { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; }
        .btn-hover { transition: all 0.2s ease-in-out; }
        .btn-hover:hover { transform: translateY(-3px); box-shadow: 0 6px 20px rgba(0,0,0,0.15); }
      `}</style>

      <div style={styles.card}>
        <div style={styles.logoContainer}>
          <div style={styles.logoText}>TrustPay.id 🛡️</div>
        </div>
        
        <div style={styles.hero}>
          <h3 style={styles.heroH3}>Halo, selamat datang!</h3>
          <h1 style={styles.heroH1}>Satu aplikasi untuk semua kebutuhan kamu.</h1>
          <p style={styles.heroP}>Kelola semua pembayaran Anda dalam satu akun.</p>
        </div>

        <div style={styles.btnGroup}>
          <button onClick={() => setPage('daftar')} className="btn-hover" style={{...styles.btn, ...styles.btnDaftar}}>
            Daftar
          </button>
          <button onClick={() => setPage('masuk')} className="btn-hover" style={{...styles.btn, ...styles.btnLogin}}>
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  welcomeContainer: { height: '100vh', width: '100vw', overflow: 'hidden', position: 'absolute', top: 0, left: 0 },
  card: { background: 'linear-gradient(135deg, #7da7f9 0%, #4a7ff6 40%, #3562df 100%)', width: '100%', height: '100%', paddingLeft: '10%', color: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start' },
  logoContainer: { display: 'flex', alignItems: 'center', gap: '12px', position: 'absolute', top: '12%', left: '10%' },
  logoText: { fontWeight: 700, fontSize: '38px', letterSpacing: '-0.5px' },
  hero: { maxWidth: '850px', textAlign: 'left', marginTop: '40px' },
  heroH3: { fontSize: '24px', fontWeight: 300, marginBottom: '16px', opacity: 0.9 },
  heroH1: { fontSize: '60px', fontWeight: 700, lineHeight: 1.2, marginBottom: '24px', color: '#ffffff' },
  heroP: { fontSize: '18px', fontWeight: 300, opacity: 0.85, marginBottom: '48px' },
  btnGroup: { display: 'flex', gap: '20px' },
  btn: { width: '170px', height: '54px', borderRadius: '14px', cursor: 'pointer', fontWeight: 600, fontSize: '18px', border: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' },
  btnDaftar: { backgroundColor: '#0029db', color: 'white' },
  btnLogin: { backgroundColor: 'transparent', color: 'white', border: '2px solid #ffffff' }
};