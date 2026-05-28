import { useState, useEffect } from 'preact/hooks';

export default function KonfirmPin({ isOpen, onClose, onSuccess }) {
  const [pin, setPin] = useState('');
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => setAnimate(true), 10); 
    } else {
      setAnimate(false);
    }
  }, [isOpen]);

  const handleNumberClick = (num) => {
    if (pin.length < 6) {
      setPin(pin + num);
    }
  };

  const handleBackspace = () => {
    setPin(pin.slice(0, -1));
  };

  const handleOkSubmit = () => {
    if (pin.length === 6) {
      alert('Transaksi Sukses Berhasil Diproses!');
      setPin('');
      if (onSuccess) onSuccess();
    } else {
      alert('Masukkan 6 digit PIN TrustPay Anda');
    }
  };

  if (!isOpen) return null;

  const styles = {
    overlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: 'rgba(0, 0, 0, 0.45)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      opacity: animate ? 1 : 0,
      transition: 'opacity 0.3s ease-in-out',
    },
    popupBox: {
      backgroundColor: '#ffffff',
      width: '400px',
      borderRadius: '16px',
      padding: '40px 30px',
      boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.15)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      fontFamily: "'Poppins', sans-serif",
      transform: animate ? 'translateY(0)' : 'translateY(100vh)',
      transition: 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)', 
    },
    title: { fontSize: '24px', fontWeight: '700', marginBottom: '6px', color: '#000000', letterSpacing: '-0.3px', fontFamily: "'Poppins', sans-serif" },
    subtitle: { fontSize: '13px', color: '#718096', marginBottom: '40px', fontWeight: '500', fontFamily: "'Poppins', sans-serif" },
    pinDisplay: { display: 'flex', gap: '14px', marginBottom: '50px' },
    circle: (filled) => ({
      width: '18px',
      height: '18px',
      borderRadius: '50%',
      border: '2px solid #A0AEC0',
      backgroundColor: filled ? '#000000' : 'transparent', 
      transition: 'background-color 0.12s ease',
    }),
    keypad: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px 35px', justifyItems: 'center', width: '100%' },
    keyButton: { width: '65px', height: '65px', borderRadius: '50%', border: 'none', backgroundColor: '#EAEFF8', fontSize: '22px', fontWeight: '700', color: '#000000', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', outline: 'none', fontFamily: "'Poppins', sans-serif" },
    actionButton: { width: '65px', height: '65px', background: 'none', border: 'none', fontSize: '15px', fontWeight: '700', color: '#000000', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', outline: 'none', fontFamily: "'Poppins', sans-serif" }
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.popupBox} onClick={(e) => e.stopPropagation()}>
        <h2 style={styles.title}>Masukkan PIN Anda</h2>
        <p style={styles.subtitle}>PIN TrustPay.id 6 digit kamu.</p>

        {/* Indikator Titik Lingkaran PIN */}
        <div style={styles.pinDisplay}>
          {[...Array(6)].map((_, i) => (
            <div key={i} style={styles.circle(i < pin.length)} />
          ))}
        </div>

        {/* Layout Tombol Angka Numpad */}
        <div style={styles.keypad}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <button key={num} onClick={() => handleNumberClick(num.toString())} style={styles.keyButton}>
              {num}
            </button>
          ))}
          
          {/* Kiri Bawah: Icon Backspace */}
          <button onClick={handleBackspace} style={styles.actionButton}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"></path>
              <line x1="18" y1="9" x2="12" y2="15"></line>
              <line x1="12" y1="9" x2="18" y2="15"></line>
            </svg>
          </button>
          
          {/* Tengah Bawah: Angka 0 */}
          <button onClick={() => handleNumberClick('0')} style={styles.keyButton}>0</button>

          {/* Kanan Bawah: Tombol Aksi OK */}
          <button onClick={handleOkSubmit} style={styles.actionButton}>OK</button>
        </div>
      </div>
    </div>
  );
}