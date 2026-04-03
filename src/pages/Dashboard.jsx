import { useState, useEffect } from 'react';
import { getAllItems, updateLastWorn } from '../db/db';
import { RefreshCw, CheckCircle, Smartphone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAlert } from '../context/AlertContext';
import ThemeToggle from '../components/ThemeToggle';
import { APP_CONFIG } from '../config';

export default function Dashboard({ theme, toggleTheme, suggestionDelay }) {
  const { showToast } = useAlert();
  const [items, setItems] = useState([]);
  const [suggestion, setSuggestion] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    setLoading(true);
    const all = await getAllItems();
    setItems(all);
    if (all.length >= 2) {
      generateCombo(all);
    }
    setLoading(false);
  };

  const generateCombo = (allPossibleItems = items) => {
    const now = new Date();
    const delayInMs = (suggestionDelay || 3) * 24 * 60 * 60 * 1000;

    const availableItems = allPossibleItems.filter(item => {
      if (!item.lastWorn) return true;
      const last = new Date(item.lastWorn);
      return (now - last) >= delayInMs;
    });

    // If no items match the criteria, fallback to the original list to avoid a blank screen
    const pool = availableItems.length >= 2 ? availableItems : allPossibleItems;

    const tops = pool.filter(i => i.category === 'Topwear');
    const bottoms = pool.filter(i => i.category === 'Lowerwear');

    if (tops.length === 0 || bottoms.length === 0) return null;

    // Sort by lastWorn (oldest first)
    const sortFn = (a, b) => {
      if (!a.lastWorn) return -1;
      if (!b.lastWorn) return 1;
      return new Date(a.lastWorn) - new Date(b.lastWorn);
    };

    const sortedTops = [...tops].sort(sortFn);
    const sortedBottoms = [...bottoms].sort(sortFn);

    // Pick from the top 5 least worn or random if fewer
    const getLeastWorn = (list) => {
      const pool = list.slice(0, Math.min(5, list.length));
      return pool[Math.floor(Math.random() * pool.length)];
    };

    setSuggestion({
      top: getLeastWorn(sortedTops),
      bottom: getLeastWorn(sortedBottoms)
    });
  };

  const handleHaptic = () => {
    if (window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate(APP_CONFIG.HAPTICS.BUTTONS); 
    }
  };

  const handleShuffle = () => {
    handleHaptic();
    generateCombo();
  };

  const handleWear = async () => {
    if (suggestion) {
      handleHaptic();
      await updateLastWorn(suggestion.top.id);
      await updateLastWorn(suggestion.bottom.id);
      showToast('Enjoy your day! Look logged.');
      await loadItems();
    }
  };

  return (
    <div className="page" style={{ padding: '20px' }}>
      <header style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>Suggestify</h1>
          <p style={{ color: 'var(--text-muted)' }}>Ready for your daily look?</p>
        </div>
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </header>

      {loading ? (
        <p>Thinking...</p>
      ) : items.length < 2 ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: '40px' }}>
          <Smartphone size={48} style={{ marginBottom: '16px', color: 'var(--primary)' }} />
          <h3>Welcome!</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '12px' }}>
            Add at least one Topwear and one Lowerwear to start getting suggestions.
          </p>
        </div>
      ) : suggestion ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <AnimatePresence mode="wait">
            <motion.div 
              key={`${suggestion.top.id}-${suggestion.bottom.id}`}
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 100 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
            >
              <div className="glass-card" style={{ padding: '12px' }}>
                <img src={suggestion.top.image} alt="Top" style={{ width: '100%', borderRadius: '16px', objectFit: 'cover' }} />
                <div style={{ padding: '12px 8px 4px' }}>
                  <span style={{ fontSize: '12px', color: 'var(--primary)', fontWeight: '600' }}>TOP</span>
                  <h3 style={{ fontSize: '18px' }}>{suggestion.top.subcategory}</h3>
                </div>
              </div>

              <div className="glass-card" style={{ padding: '12px' }}>
                <img src={suggestion.bottom.image} alt="Bottom" style={{ width: '100%', borderRadius: '16px', objectFit: 'cover' }} />
                <div style={{ padding: '12px 8px 4px' }}>
                  <span style={{ fontSize: '12px', color: 'var(--primary)', fontWeight: '600' }}>BOTTOM</span>
                  <h3 style={{ fontSize: '18px' }}>{suggestion.bottom.subcategory}</h3>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
            <button className="btn btn-secondary" style={{ flex: 1 }} onClick={handleShuffle}>
              <RefreshCw size={20} /> Shuffle
            </button>
            <button className="btn btn-primary" style={{ flex: 2 }} onClick={handleWear}>
              <CheckCircle size={20} /> Wear Today
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
