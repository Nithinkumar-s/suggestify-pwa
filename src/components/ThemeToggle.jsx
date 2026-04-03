import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ThemeToggle({ theme, toggleTheme }) {
  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={toggleTheme}
      className="btn btn-secondary"
      style={{
        padding: '10px',
        borderRadius: '50%',
        width: '44px',
        height: '44px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '1px solid var(--glass-border)'
      }}
    >
      {theme === 'dark' ? (
        <Sun size={20} color="#ffffff" />
      ) : (
        <Moon size={20} color="#000000" />
      )}
    </motion.button>
  );
}
