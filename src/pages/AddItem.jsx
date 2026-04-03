import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Upload, Check, X } from 'lucide-react';
import { addItem } from '../db/db';
import ThemeToggle from '../components/ThemeToggle';
import { useAlert } from '../context/AlertContext';
import { APP_CONFIG } from '../config';

const CATEGORIES = {
  'Topwear': ['Shirt', 'T-shirt', 'Polo', 'Hoodie', 'Sweater'],
  'Lowerwear': ['Jeans', 'Chinos', 'Shorts', 'Trousers']
};

export default function AddItem({ theme, toggleTheme }) {
  const { showToast } = useAlert();
  const [image, setImage] = useState(null);
  const [category, setCategory] = useState('Topwear');
  const [subcategory, setSubcategory] = useState('Shirt');
  const [loading, setLoading] = useState(false);
  const cameraInputRef = useRef(null);
  const galleryInputRef = useRef(null);
  const navigate = useNavigate();

  const handleHaptic = () => {
    if (window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate(APP_CONFIG.HAPTICS.BUTTONS);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    if (!image) return showToast('Please add an image');
    setLoading(true);
    try {
      await addItem({
        image,
        category,
        subcategory
      });
      showToast('Piece added successfully!');
      setImage(null);
      setCategory('Topwear');
      setSubcategory('Shirt');
    } catch (err) {
      console.error(err);
      showToast('Failed to save item');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page" style={{ padding: '20px' }}>
      <header style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 style={{ fontSize: '28px' }}>New Piece</h1>
          <p style={{ color: 'var(--text-muted)' }}>Add to your digital wardrobe</p>
        </div>
        <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      </header>

      <div className="image-upload-wrapper" style={{ marginBottom: '24px' }}>
        {image ? (
          <img src={image} alt="Clothing item" />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%', padding: '20px' }}>
            <button 
              className="btn btn-primary" 
              onClick={() => cameraInputRef.current.click()}
              style={{ padding: '16px', borderRadius: '12px' }}
            >
              <Camera size={24} /> Take Photo
            </button>
            <button 
              className="btn btn-secondary" 
              onClick={() => galleryInputRef.current.click()}
              style={{ padding: '16px', borderRadius: '12px' }}
            >
              <Upload size={24} /> Choose from Gallery
            </button>
          </div>
        )}
        <input 
          type="file" 
          accept="image/*" 
          capture="environment" 
          ref={cameraInputRef} 
          onChange={handleImageChange} 
          style={{ display: 'none' }}
        />
        <input 
          type="file" 
          accept="image/*" 
          ref={galleryInputRef} 
          onChange={handleImageChange} 
          style={{ display: 'none' }}
        />
      </div>

      <div className="glass-card" style={{ marginBottom: '24px' }}>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--text-muted)' }}>Category</label>
          <div style={{ display: 'flex', gap: '10px' }}>
            {Object.keys(CATEGORIES).map(cat => (
              <button
                key={cat}
                className={`btn ${category === cat ? 'btn-primary' : 'btn-secondary'}`}
                style={{ flex: 1, padding: '10px' }}
                onClick={() => {
                  setCategory(cat);
                  setSubcategory(CATEGORIES[cat][0]);
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--text-muted)' }}>Type</label>
          <select 
            value={subcategory} 
            onChange={(e) => setSubcategory(e.target.value)}
          >
            {CATEGORIES[category].map(sub => (
              <option key={sub} value={sub}>{sub}</option>
            ))}
          </select>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '12px' }}>
        <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => navigate(-1)}>
          <X size={20} /> Cancel
        </button>
        <button 
          className="btn btn-primary" 
          style={{ flex: 2 }} 
          onClick={() => {
            handleHaptic();
            handleSave();
          }}
          disabled={loading || !image}
        >
          {loading ? 'Saving...' : <><Check size={20} /> Save Piece</>}
        </button>
      </div>
    </div>
  );
}
