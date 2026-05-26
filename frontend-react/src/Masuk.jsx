import { useState } from 'preact/hooks';

export function Masuk({ onBack, onLoginSuccess }) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Validasi dasar agar tombol aktif (input tidak boleh kosong)
  const isFormValid = identifier.trim() !== '' && password.trim() !== '';

  const handleLogin = (e) => {
    e.preventDefault(); // Mencegah reload halaman browser
    
    if (isFormValid) {
      alert('Login Berhasil!');
      
      // Memicu perpindahan halaman langsung ke Dashboard di App.jsx
      if (onLoginSuccess) {
        onLoginSuccess();
      }
    }
  };

  return (
    <div style={styles.container}>
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Poppins', sans-serif; }
        body, html { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; }
        .btn-active:hover { opacity: 0.95; transform: translateY(-1px); }
      `}</style>

      {/* SISI KIRI: BANNER GRADASI */}
      <div style={styles.leftBanner}>
        {/* PERBAIKAN: Menggunakan layout normal tanpa absolute agar sejajar sempurna dengan teks hero */}
        <div onClick={onBack} style={{...styles.logoContainer, cursor: 'pointer'}} title="Kembali ke halaman utama">
          <div style={styles.logoText}>TrustPay.id 🛡️</div>
        </div>
        <div style={styles.hero}>
          <h3 style={styles.heroH3}>Halo, selamat datang!</h3>
          <h1 style={styles.heroH1}>Satu aplikasi untuk semua kebutuhan kamu.</h1>
          <p style={styles.heroP}>Kelola semua pembayaran Anda dalam satu akun.</p>
        </div>
      </div>

      {/* SISI KANAN: FORM LOGIN */}
      <div style={styles.rightForm}>
        <form onSubmit={handleLogin} style={styles.formCard}>
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>Nama Pengguna atau Email</label>
            <input 
              type="text" 
              placeholder="Nama Pengguna atau Email" 
              value={identifier}
              onInput={(e) => setIdentifier(e.target.value)}
              style={styles.input} 
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <div style={styles.passwordWrapper}>
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="Masukkan password akun" 
                value={password}
                onInput={(e) => setPassword(e.target.value)}
                style={styles.inputPassword} 
              />
              <span onClick={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={showPassword ? "#3b66df" : "#a5b1ca"} stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                </svg>
              </span>
            </div>
          </div>

          <button 
            type="submit"
            disabled={!isFormValid} 
            className={isFormValid ? "btn-active" : ""} 
            style={{
              ...styles.btnSubmit, 
              backgroundColor: isFormValid ? '#3b66df' : '#8fa8f4', 
              cursor: isFormValid ? 'pointer' : 'not-allowed'
            }}
          >
            Masuk Akun
          </button>
          
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: { display: 'flex', width: '100vw', height: '100vh', overflow: 'hidden', position: 'absolute', top: 0, left: 0 },
  // PERBAIKAN: flex-start dan berikan padding atas/bawah agar konten terdistribusi rapi
  leftBanner: { flex: 1, background: 'linear-gradient(135deg, #7da7f9 0%, #4a7ff6 40%, #3562df 100%)', padding: '8% 0 8% 10%', color: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'flex-start' },
  // PERBAIKAN: Menghapus position absolute agar nempel langsung di grid kiri paling luar dan otomatis segaris lurus ke bawah dengan teks hero
  logoContainer: { display: 'flex', alignItems: 'center', gap: '12px' },
  logoText: { fontWeight: 700, fontSize: '38px', letterSpacing: '-0.5px' },
  // PERBAIKAN: Menyesuaikan margin atas agar jaraknya proporsional dari logo atas
  hero: { maxWidth: '520px', textAlign: 'left', marginTop: 'auto', marginBottom: 'auto' },
  heroH3: { fontSize: '24px', fontWeight: 300, marginBottom: '16px', opacity: 0.9 },
  heroH1: { fontSize: '56px', fontWeight: 700, lineHeight: 1.2, marginBottom: '24px', color: '#ffffff', letterSpacing: '-0.5px' },
  heroP: { fontSize: '18px', fontWeight: 300, opacity: 0.85 },
  rightForm: { flex: 1, backgroundColor: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center' },
  formCard: { width: '100%', maxWidth: '460px', padding: '0 30px', display: 'flex', flexDirection: 'column', gap: '20px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '8px' },
  label: { fontWeight: '600', fontSize: '14px', color: '#333333' },
  input: { width: '100%', padding: '16px 20px', borderRadius: '12px', border: 'none', backgroundColor: '#eff3fe', fontSize: '15px', color: '#333', outline: 'none' },
  passwordWrapper: { position: 'relative', width: '100%' },
  inputPassword: { width: '100%', padding: '16px 50px 16px 20px', borderRadius: '12px', border: 'none', backgroundColor: '#eff3fe', fontSize: '15px', outline: 'none', color: '#333' },
  eyeIcon: { position: 'absolute', right: '18px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', display: 'flex', alignItems: 'center' },
  btnSubmit: { width: '100%', padding: '16px', borderRadius: '14px', color: 'white', border: 'none', fontWeight: '600', fontSize: '16px', marginTop: '15px', transition: 'all 0.2s ease-in-out' }
};