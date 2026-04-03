import { createContext, useContext, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, AlertCircle } from 'lucide-react';

const AlertContext = createContext();

export function AlertProvider({ children }) {
  const [modal, setModal] = useState(null); // { title, message, onConfirm, confirmText, cancelText }
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, duration = 3000) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, duration);
  }, []);

  const confirm = useCallback((config) => {
    return new Promise((resolve) => {
      setModal({
        ...config,
        onConfirm: () => {
          setModal(null);
          resolve(true);
        },
        onCancel: () => {
          setModal(null);
          resolve(false);
        }
      });
    });
  }, []);

  return (
    <AlertContext.Provider value={{ showToast, confirm }}>
      {children}
      
      {/* Toast Layer */}
      <div className="toast-container">
        <AnimatePresence>
          {toasts.map(toast => (
            <motion.div
              key={toast.id}
              initial={{ y: -50, opacity: 0, scale: 0.8 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -20, opacity: 0, scale: 0.8 }}
              className="toast-item"
            >
              <CheckCircle size={18} />
              {toast.message}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Modal Layer */}
      <AnimatePresence>
        {modal && (
          <div className="modal-overlay">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="modal-content"
            >
              <h2 style={{ marginBottom: '12px' }}>{modal.title}</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>{modal.message}</p>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button 
                  className="btn btn-secondary" 
                  style={{ flex: 1 }} 
                  onClick={modal.onCancel}
                >
                  {modal.cancelText || 'Cancel'}
                </button>
                <button 
                  className="btn btn-primary" 
                  style={{ flex: 1 }} 
                  onClick={modal.onConfirm}
                >
                  {modal.confirmText || 'Confirm'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AlertContext.Provider>
  );
}

export const useAlert = () => useContext(AlertContext);
