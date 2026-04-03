import { useState, useEffect } from 'react';
import { getAllItems, deleteItem } from '../db/db';
import { Trash2, Filter, X } from 'lucide-react';
import { useAlert } from '../context/AlertContext';
import ThemeToggle from '../components/ThemeToggle';
import { APP_CONFIG } from '../config';

export default function Wardrobe({ theme, toggleTheme }) {
  const { confirm, showToast } = useAlert();
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  const handleHaptic = () => {
    if (window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate(APP_CONFIG.HAPTICS.BUTTONS);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    setLoading(true);
    const all = await getAllItems();
    setItems(all);
    setLoading(false);
  };

  const handleDelete = async (id) => {
    const isConfirmed = await confirm({
      title: 'Delete Piece?',
      message: 'Are you sure you want to remove this item from your wardrobe?',
      confirmText: 'Delete',
      cancelText: 'Keep'
    });

    if (isConfirmed) {
      await deleteItem(id);
      showToast('Item removed');
      loadItems();
    }
  };

  const formatLastWorn = (date) => {
    if (!date) return 'Never worn';
    const now = new Date();
    const last = new Date(date);
    const diffTime = Math.abs(now - last);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Used Today';
    if (diffDays === 1) return 'Used Yesterday';
    if (diffDays < 7) return `Used ${diffDays} days ago`;
    return `Used on ${last.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}`;
  };

  const filteredItems = filter === 'All' 
    ? items 
    : items.filter(i => i.category === filter);

  return (
    <div className="page" style={{ padding: '20px' }}>
      <header style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 style={{ fontSize: '28px' }}>Wardrobe</h1>
          <p style={{ color: 'var(--text-muted)' }}>{items.length} items total</p>
        </div>
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </header>

      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', marginBottom: '24px', paddingBottom: '8px' }}>
        {['All', 'Topwear', 'Lowerwear'].map(f => (
          <button
            key={f}
            className={`btn ${filter === f ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '8px 20px', borderRadius: '12px', whiteSpace: 'nowrap' }}
            onClick={() => {
              handleHaptic();
              setFilter(f);
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>Loading pieces...</p>
      ) : filteredItems.length === 0 ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: '40px' }}>
          <p style={{ color: 'var(--text-muted)' }}>No items found in this category.</p>
        </div>
      ) : (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(2, 1fr)', 
          gap: '16px' 
        }}>
          {filteredItems.map(item => (
            <div key={item.id} className="glass-card" style={{ padding: '8px', position: 'relative' }}>
              <img 
                src={item.image} 
                alt={item.subcategory} 
                style={{ width: '100%', borderRadius: '16px', aspectRatio: '1/1', objectFit: 'cover' }} 
              />
              <div style={{ padding: '8px' }}>
                <p style={{ fontSize: '14px', fontWeight: '600' }}>{item.subcategory}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{item.category}</p>
                  <p style={{ fontSize: '10px', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                    {formatLastWorn(item.lastWorn)}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => handleDelete(item.id)}
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  background: 'rgba(0,0,0,0.4)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '50%',
                  width: '28px',
                  height: '28px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  cursor: 'pointer',
                  zIndex: 10
                }}
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
