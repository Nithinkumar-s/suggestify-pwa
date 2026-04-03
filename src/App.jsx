import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AlertProvider } from './context/AlertContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Wardrobe from './pages/Wardrobe';
import AddItem from './pages/AddItem';
import Settings from './pages/Settings';

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  const [suggestionDelay, setSuggestionDelay] = useState(() => {
    return parseInt(localStorage.getItem('suggestionDelay')) || 3;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('suggestionDelay', suggestionDelay);
  }, [suggestionDelay]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <AlertProvider>
      <Router>
        <main>
          <Routes>
            <Route path="/" element={<Dashboard theme={theme} toggleTheme={toggleTheme} suggestionDelay={suggestionDelay} />} />
            <Route path="/wardrobe" element={<Wardrobe theme={theme} toggleTheme={toggleTheme} />} />
            <Route path="/add" element={<AddItem theme={theme} toggleTheme={toggleTheme} />} />
            <Route path="/settings" element={<Settings 
              theme={theme} 
              toggleTheme={toggleTheme} 
              suggestionDelay={suggestionDelay} 
              setSuggestionDelay={setSuggestionDelay} 
            />} />
          </Routes>
        </main>
        
        <Navbar theme={theme} />
      </Router>
    </AlertProvider>
  );
}

export default App;
