import { NavLink } from 'react-router-dom';
import { Home, Shirt, PlusCircle, Settings } from 'lucide-react';
import { motion } from 'framer-motion';
import { APP_CONFIG } from '../config';

export default function Navbar({ theme }) {
  const handleHaptic = () => {
    if (window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate(APP_CONFIG.HAPTICS.NAVBAR); 
    }
  };

  return (
    <nav className="bottom-nav">
      <NavLink
        to="/"
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        onClick={handleHaptic}
      >
        {({ isActive }) => (
          <>
            <Home size={24} style={{ zIndex: 3 }} />
            {isActive && (
              <motion.div
                layoutId="nav-indicator"
                className="nav-indicator"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
          </>
        )}
      </NavLink>

      <NavLink
        to="/add"
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        onClick={handleHaptic}
      >
        {({ isActive }) => (
          <>
            <PlusCircle size={28} style={{ zIndex: 3 }} />
            {isActive && (
              <motion.div
                layoutId="nav-indicator"
                className="nav-indicator"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
          </>
        )}
      </NavLink>

      <NavLink
        to="/wardrobe"
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        onClick={handleHaptic}
      >
        {({ isActive }) => (
          <>
            <Shirt size={24} style={{ zIndex: 3 }} />
            {isActive && (
              <motion.div
                layoutId="nav-indicator"
                className="nav-indicator"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
          </>
        )}
      </NavLink>

      <NavLink
        to="/settings"
        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
        onClick={handleHaptic}
      >
        {({ isActive }) => (
          <>
            <Settings size={24} style={{ zIndex: 3 }} />
            {isActive && (
              <motion.div
                layoutId="nav-indicator"
                className="nav-indicator"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
          </>
        )}
      </NavLink>
    </nav>
  );
}
