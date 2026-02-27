import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import '../../styles/components/Navbar.css';

const Navbar = () => {
  const { user, logout, isAdmin, isCustomer } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className={`navbar-elitedrive ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        {/* Бренд логотипы */}
        <div className="nav-brand">
        <div className="brand-logo">
         <img 
           src="/images/logo.jpg" 
          alt="EliteDrive Logo" 
          className="logo-image" 
    />
  </div>
  <div className="brand-text">
    <span className="brand-title">EliteDrive</span>
    <span className="brand-subtitle">Премиум Жалға Алу</span>
  </div>
</div>


        {/* Навигация сілтемелері */}
        <div className="nav-content">
          {user ? (
            <div className="user-section">
              {/* Пайдаланушы ақпараты */}
              <div className="user-info">
                <div className="user-avatar">
                  {user.name?.charAt(0).toUpperCase()}
                </div>
                <div className="user-details">
                  <span className="user-greeting">Қош келдіңіз!</span>
                  <span className="user-name">{user.name}</span>
                </div>
              </div>

              {/* Пайдаланушы белгішелері */}
              <div className="user-badges">
                {isAdmin() && (
                  <span className="badge admin-badge">
                    <span className="badge-icon">⚡</span>
                    Админ
                  </span>
                )}
                {isCustomer() && (
                  <span className="badge customer-badge">
                    {/* <span className="badge-icon">👑</span> */}
                    Стандарт
                  </span>
                )}
              </div>

              {/* Шығу түймесі */}
              <button 
                className="logout-btn"
                onClick={handleLogout}
                title="Шығу"
              >
                {/* <span className="logout-icon">🚪</span> */}
                <span className="logout-text">Шығу</span>
              </button>
            </div>
          ) : (
            <div className="guest-section">
              <span className="guest-message">
                Кіріңіз немесе тіркеліңіз
              </span>
              <div className="guest-actions">
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;