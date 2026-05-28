import { useState } from 'preact/hooks';

export function Dashboard({ onLogout, onAddWallet, onSend }) {
  const [hoveredBtn, setHoveredBtn] = useState(null);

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
    return baseStyle;
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.logoText}>TrustPay<span style={styles.logoDot}>.id</span></div>
        <nav style={styles.navMenu}>
          <span style={styles.navItem} onClick={() => onLogout?.()}>Logout</span>
        </nav>
      </header>

      <main style={styles.mainContent}>
        <div style={styles.glassBanner}>
          <div style={styles.balanceLabel}>Total Saldo</div>
          <div style={styles.balanceAmount}>Rp 14.500.000</div>
        </div>

        <div style={styles.actionGrid}>
          {/* Tombol ADD */}
          <div style={getCardStyle('add')} onMouseEnter={() => setHoveredBtn('add')} onMouseLeave={() => setHoveredBtn(null)} onClick={() => onAddWallet?.()}>
            <div style={styles.iconCircle}>＋</div>
            <div style={styles.actionText}>ADD</div>
          </div>

          {/* Tombol SEND - Pastikan memanggil onSend() */}
          <div style={getCardStyle('send')} onMouseEnter={() => setHoveredBtn('send')} onMouseLeave={() => setHoveredBtn(null)} onClick={() => onSend?.()}>
            <div style={styles.iconSend}>▶</div>
            <div style={styles.actionText}>SEND</div>
          </div>

          {/* Tombol EXCHANGE */}
          <div style={getCardStyle('exchange')} onMouseEnter={() => setHoveredBtn('exchange')} onMouseLeave={() => setHoveredBtn(null)} onClick={() => {}}>
            <div style={styles.iconExchange}>⇅</div>
            <div style={styles.actionText}>EXCHANGE</div>
          </div>
        </div>
      </main>
    </div>
  );
}

// (Styles tetap sama)
const styles = {
  container: { backgroundColor: '#ffffff', height: '100vh', width: '100vw', padding: '40px 10%', display: 'flex', flexDirection: 'column' },
  header: { display: 'flex', justifyContent: 'space-between', marginBottom: '20px' },
  logoText: { fontSize: '38px', fontWeight: '700', color: '#1e40af' },
  logoDot: { color: '#3b82f6' },
  navMenu: { display: 'flex', gap: '30px' },
  navItem: { fontSize: '15px', fontWeight: '700', cursor: 'pointer' },
  mainContent: { background: 'linear-gradient(135deg, #7da7f9 0%, #3562df 100%)', borderRadius: '20px', padding: '35px', flex: 1, display: 'flex', flexDirection: 'column', gap: '25px' },
  glassBanner: { height: '110px', background: 'rgba(255, 255, 255, 0.15)', borderRadius: '16px', padding: '20px 30px' },
  balanceLabel: { color: 'rgba(255, 255, 255, 0.85)', fontSize: '14px', fontWeight: '600' },
  balanceAmount: { color: '#ffffff', fontSize: '32px', fontWeight: '700' },
  actionGrid: { display: 'flex', gap: '20px', flex: 1 },
  glassCard: { flex: 1, background: 'rgba(255, 255, 255, 0.12)', borderRadius: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#ffffff', transition: 'all 0.3s ease' },
  iconCircle: { width: '65px', height: '65px', border: '2px solid #ffffff', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '28px' },
  iconSend: { fontSize: '42px' },
  iconExchange: { fontSize: '42px' },
  actionText: { fontSize: '16px', fontWeight: '700' },
};