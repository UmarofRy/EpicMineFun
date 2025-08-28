import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [serverStatus, setServerStatus] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    fetchServerStatus();
    const interval = setInterval(fetchServerStatus, 30000);
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const fetchServerStatus = async () => {
    try {
      const response = await fetch('https://api.mcsrvstat.us/3/epicmine.fun');
      const data = await response.json();
      setServerStatus(data);
    } catch (error) {
      console.error('Server holatini olishda xatolik:', error);
      // Fallback data
      setServerStatus({
        online: true,
        players: { online: 45, max: 100 }
      });
    }
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const navigation = [
    { name: 'Bosh sahifa', href: '/' },
    { name: 'O\'yinchilar', href: '/players' },
    { name: 'Qoidalar', href: '/rules' },
    { name: 'Do\'kon', href: '/donate' },
    { name: 'Jamoa', href: '/team' },
    { name: 'Blog', href: '/blog' },
    { name: 'Reyting', href: '/leaderboard' },
    { name: 'Aloqa', href: '/contact' },
  ];

  const copyServerIP = async () => {
    try {
      await navigator.clipboard.writeText('epicmine.fun');
      // Add toast notification here if needed
    } catch (error) {
      console.error('IP nusxalashda xatolik:', error);
    }
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : 'transparent'}`}>
      <div className="header-container">
        <div className="header-content">
          {/* Logo */}
          <Link to="/" className="header-logo">
            <div className="logo-icon">E</div>
            <div className="logo-text">
              <h1 className="logo-title">EPICMINE.FUN</h1>
              <p className="logo-subtitle">epicmine.fun</p>
            </div>
          </Link>

          {/* Server Status - Desktop */}
          <div className="server-status">
            <div className="status-info">
              <div className={`status-dot ${serverStatus?.online ? 'online' : 'offline'}`}></div>
              <span className="status-text">
                {serverStatus?.online ? 'Server faol' : 'Server faol emas'}
              </span>
            </div>
            <div className="status-divider"></div>
            <div className="players-info">
              <svg className="players-icon" fill="currentColor" viewBox="0 0 20 20">
                <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
              </svg>
              <span className="players-count">
                {serverStatus?.players?.online || 0}/{serverStatus?.players?.max || 100}
              </span>
            </div>
            <button 
              onClick={copyServerIP}
              className="ip-copy-btn"
              title="IP nusxalash"
            >
              IP nusxalash
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            {navigation.slice(0, 6).map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`nav-link ${location.pathname === item.href ? 'active' : ''}`}
              >
                {item.name}
              </Link>
            ))}
            
            {/* More dropdown */}
            <div className="more-dropdown">
              <button className="more-button">
                Yana
                <svg className="chevron-icon" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                </svg>
              </button>
              <div className="dropdown-menu">
                {navigation.slice(6).map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`dropdown-link ${location.pathname === item.href ? 'active' : ''}`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          {/* Header Actions */}
          <div className="header-actions">
            <button
              onClick={toggleDarkMode}
              className="theme-toggle"
              aria-label="Mavzu o'zgartirish"
            >
              <svg className="theme-icon" fill="currentColor" viewBox="0 0 20 20">
                {isDarkMode ? (
                  <path d="M10 2L13.09 8.26L20 9L14 14.74L15.18 21.02L10 18L4.82 21.02L6 14.74L0 9L6.91 8.26L10 2Z" />
                ) : (
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                )}
              </svg>
            </button>

            <Link to="/login" className="auth-button login">
              Kirish
            </Link>

            <Link to="/register" className="auth-button register">
              Ro'yxatdan o'tish
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="mobile-menu-button"
            aria-label="Mobil menyu"
          >
            <div className={`hamburger ${isMenuOpen ? 'open' : ''}`}>
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
              <span className="hamburger-line"></span>
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`mobile-nav ${isMenuOpen ? 'open' : 'closed'}`}>
          {/* Server Status - Mobile */}
          <div className="mobile-server-status">
            <div className="status-info">
              <div className={`status-dot ${serverStatus?.online ? 'online' : 'offline'}`}></div>
              <span className="status-text">
                {serverStatus?.online ? 'Faol' : 'Faol emas'}
              </span>
            </div>
            <div className="players-info">
              <svg className="players-icon" fill="currentColor" viewBox="0 0 20 20">
                <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
              </svg>
              <span className="players-count">
                {serverStatus?.players?.online || 0}/{serverStatus?.players?.max || 100}
              </span>
            </div>
            <button 
              onClick={copyServerIP}
              className="ip-copy-btn"
            >
              IP
            </button>
          </div>

          {/* Mobile Navigation Links */}
          <div className="mobile-nav-links">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`mobile-nav-link ${location.pathname === item.href ? 'active' : ''}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Mobile Actions */}
          <div className="mobile-actions">
            <button
              onClick={toggleDarkMode}
              className="mobile-theme-toggle"
            >
              <svg className="theme-icon" fill="currentColor" viewBox="0 0 20 20">
                {isDarkMode ? (
                  <path d="M10 2L13.09 8.26L20 9L14 14.74L15.18 21.02L10 18L4.82 21.02L6 14.74L0 9L6.91 8.26L10 2Z" />
                ) : (
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                )}
              </svg>
              {isDarkMode ? 'Yorug\' rejim' : 'Qorong\'u rejim'}
            </button>
            
            <div className="mobile-auth-buttons">
              <Link
                to="/login"
                className="mobile-auth-button login"
                onClick={() => setIsMenuOpen(false)}
              >
                Kirish
              </Link>
              
              <Link
                to="/register"
                className="mobile-auth-button register"
                onClick={() => setIsMenuOpen(false)}
              >
                Ro'yxatdan o'tish
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
