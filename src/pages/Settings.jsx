import { Smartphone, Clock, Shield, Info } from 'lucide-react';
import ThemeToggle from '../components/ThemeToggle';
import { APP_CONFIG } from '../config';

export default function Settings({ theme, toggleTheme, suggestionDelay, setSuggestionDelay }) {
  return (
    <div className="page" style={{ padding: '20px' }}>
      <header style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 style={{ fontSize: '28px' }}>Settings</h1>
          <p style={{ color: 'var(--text-muted)' }}>App preferences & Info</p>
        </div>
        {/* Theme Toggle removed as per previous preference */}
      </header>

      <section style={{ marginBottom: '24px' }}>
        <header style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '12px',
          padding: '0 4px'
        }}>
          <h2 style={{ 
            fontSize: '12px', 
            color: 'var(--text-muted)', 
            textTransform: 'uppercase', 
            letterSpacing: '1px' 
          }}>
            Suggestion Engine
          </h2>
          <div style={{
            background: 'var(--primary)',
            color: 'var(--bg-dark)',
            padding: '2px 10px',
            borderRadius: '10px',
            fontSize: '11px',
            fontWeight: '700'
          }}>
            {suggestionDelay === 0 ? 'Disabled' : `${suggestionDelay} Days`}
          </div>
        </header>

        <div className="glass-card" style={{ padding: '16px', background: 'rgba(255,255,255,0.02)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '14px', fontWeight: '600' }}>Resting Period</span>
          </div>

          <input 
            type="range"
            min="0"
            max="14"
            step="1"
            value={suggestionDelay}
            onChange={(e) => {
              const val = parseInt(e.target.value);
              setSuggestionDelay(val);
              if (window.navigator.vibrate) {
                window.navigator.vibrate(APP_CONFIG.HAPTICS.BUTTONS);
              }
            }}
            className="aero-slider"
            style={{ margin: '8px 0' }}
          />
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ fontSize: '10px', color: 'var(--text-muted)', opacity: 0.6 }}>Instant</span>
            <span style={{ fontSize: '10px', color: 'var(--text-muted)', opacity: 0.6 }}>2 Weeks</span>
          </div>

          <p style={{ 
            fontSize: '11px', 
            color: 'var(--text-muted)', 
            textAlign: 'center',
            lineHeight: '1.4',
            opacity: 0.7,
            borderTop: '1px solid var(--glass-border)',
            paddingTop: '12px',
            marginTop: '0'
          }}>
            Worn items stay hidden for the selected days.
          </p>
        </div>
      </section>

      <section>
        <h2 style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px', textAlign: 'left' }}>
          App Information
        </h2>
        <div className="glass-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', background: 'rgba(255,255,255,0.02)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Info size={16} color="var(--text-muted)" />
              <p style={{ fontSize: '13px' }}>Version</p>
            </div>
            <p style={{ fontWeight: '600', fontSize: '13px' }}>{APP_CONFIG.VERSION}</p>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Shield size={16} color="var(--text-muted)" />
              <p style={{ fontSize: '13px' }}>Privacy</p>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Local Storage</p>
          </div>
        </div>
      </section>

      <p style={{ textAlign: 'center', fontSize: '10px', color: 'var(--text-muted)', marginTop: '40px', opacity: 0.5 }}>
        &copy; 2026 Suggestify Wardrobe. Your Digital Wardrobe.
      </p>
    </div>
  );
}
