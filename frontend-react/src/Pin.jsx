import { useState } from 'preact/hooks';

export function Pin({ onBack, onFinish }) {
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [showConfirmPin, setShowConfirmPin] = useState(false);

  // Validasi: Harus berupa 6 digit angka penuh
  const isPinValid = /^\d{6}$/.test(pin);
  // Validasi: PIN pertama dan konfirmasi harus cocok
  const isMatch = pin === confirmPin;
  // Form dinyatakan valid jika kedua kondisi di atas terpenuhi
  const isFormValid = isPinValid && isMatch;

  // Fungsi untuk memfilter input agar hanya menerima angka dan maksimal 6 karakter
  const handleDigits = (val, setter) => {
    setter(val.replace(/\D/g, '').slice(0, 6));
  };

  return (
    <div style={styles.container}>
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Poppins', sans-serif; }
        body, html { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; }
        input::placeholder { color: #a5b1ca; opacity: 1; letter-spacing: 0px !important; font-size: 15px !important; }
        .btn-active:hover { opacity: 0.95; transform: translateY(-1px); }
      `}</style>

      {/* SISI KIRI: BANNER UNTUK KESELARASAN DESAIN */}
      <div style={styles.leftBanner}>
        <div onClick={onBack} style={{...styles.logoContainer, cursor: 'pointer'}} title="Kembali ke halaman pendaftaran">
          <div style={styles.logoText}>TrustPay.id 🛡️</div>
        </div>
        <div style={styles.hero}>
          <h3 style={styles.heroH3}>Halo, selamat datang!</h3>
          <h1 style={styles.heroH1}>Satu aplikasi untuk semua kebutuhan kamu.</h1>
          <p style={styles.heroP}>Kelola semua pembayaran Anda dalam satu akun.</p>
        </div>
      </div>

      {/* SISI KANAN: FORM INPUT SECURITY PIN */}
      <div style={styles.rightForm}>
        <div style={styles.formCard}>
          
          {/* INPUT PIN UTAMA */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Buat PIN Baru</label>
            <div style={styles.passwordWrapper}>
              <input 
                type={showPin ? "text" : "password"} 
                placeholder={showPin ? "Masukkan 6 angka PIN" : "••••••"} 
                value={pin}
                onInput={(e) => handleDigits(e.target.value, setPin)}
                style={{
                  ...styles.input, 
                  letterSpacing: showPin ? '0.5px' : '14px', 
                  fontSize: showPin ? '15px' : '24px', 
                  paddingLeft: showPin ? '20px' : '26px'
                }} 
              />
              <span onClick={() => setShowPin(!showPin)} style={styles.eyeIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={showPin ? "#3b66df" : "#a5b1ca"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                </svg>
              </span>
            </div>
          </div>

          {/* INPUT KONFIRMASI PIN */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Konfirmasi PIN Baru</label>
            <div style={styles.passwordWrapper}>
              <input 
                type={showConfirmPin ? "text" : "password"} 
                placeholder={showConfirmPin ? "Ulangi 6 angka PIN" : "••••••"} 
                value={confirmPin}
                onInput={(e) => handleDigits(e.target.value, setConfirmPin)}
                style={{
                  ...styles.input, 
                  letterSpacing: showConfirmPin ? '0.5px' : '14px', 
                  fontSize: showConfirmPin ? '24px' : '24px', 
                  paddingLeft: showConfirmPin ? '20px' : '26px'
                }} 
              />
              <span onClick={() => setShowConfirmPin(!showConfirmPin)} style={styles.eyeIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={showConfirmPin ? "#3b66df" : "#a5b1ca"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                </svg>
              </span>
            </div>
            {confirmPin && !isMatch && <p style={styles.errorText}>PIN yang dimasukkan tidak cocok</p>}
          </div>

          {/* TOMBOL SUBMIT KE DASHBOARD */}
          <button 
            onClick={onFinish} 
            disabled={!isFormValid} 
            className={isFormValid ? "btn-active" : ""} 
            style={{
              ...styles.btnSubmit, 
              backgroundColor: isFormValid ? '#3b66df' : '#8fa8f4', 
              cursor: isFormValid ? 'pointer' : 'not-allowed',
              boxShadow: isFormValid ? '0 4px 14px rgba(59, 102, 223, 0.3)' : 'none'
            }}
          >
            Konfirmasi & Masuk Dashboard
          </button>
          
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { display: 'flex', width: '100vw', height: '100vh', overflow: 'hidden', position: 'absolute', top: 0, left: 0 },
  leftBanner: { flex: 1, background: 'linear-gradient(135deg, #7da7f9 0%, #4a7ff6 40%, #3562df 100%)', paddingLeft: '10%', color: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', position: 'relative' },
  logoContainer: { display: 'flex', alignItems: 'center', gap: '12px', position: 'absolute', top: '12%', left: '10%' },
  logoText: { fontWeight: 700, fontSize: '38px', letterSpacing: '-0.5px' },
  hero: { maxWidth: '520px', textAlign: 'left', marginTop: '40px' },
  heroH3: { fontSize: '24px', fontWeight: 300, marginBottom: '16px', opacity: 0.9 },
  heroH1: { fontSize: '56px', fontWeight: 700, lineHeight: 1.2, marginBottom: '24px', color: '#ffffff', letterSpacing: '-0.5px' },
  heroP: { fontSize: '18px', fontWeight: 300, opacity: 0.85 },
  rightForm: { flex: 1, backgroundColor: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center' },
  formCard: { width: '100%', maxWidth: '460px', padding: '0 30px', display: 'flex', flexDirection: 'column', gap: '24px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '8px' },
  label: { fontWeight: '600', fontSize: '14px', color: '#333333' },
  input: { width: '100%', padding: '16px 50px 16px 20px', borderRadius: '12px', border: 'none', backgroundColor: '#eff3fe', color: '#333', outline: 'none', boxSizing: 'border-box' },
  passwordWrapper: { position: 'relative', width: '100%' },
  eyeIcon: { position: 'absolute', right: '18px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', display: 'flex', alignItems: 'center' },
  errorText: { color: '#ff3b30', fontSize: '12px', marginTop: '4px', fontWeight: '500' },
  btnSubmit: { width: '100%', padding: '16px', borderRadius: '14px', color: 'white', border: 'none', fontWeight: '600', fontSize: '16px', marginTop: '10px', transition: 'all 0.2s ease-in-out' }
};