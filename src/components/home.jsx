import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
  const [serverStatus, setServerStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServerStatus();
    const interval = setInterval(fetchServerStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchServerStatus = async () => {
    try {
      const response = await fetch('https://api.mcsrvstat.us/3/epicmine.fun');
      const data = await response.json();
      setServerStatus(data);
    } catch (error) {
      console.error('Server holatini olishda xatolik:', error);
      // Fallback mock data
      setServerStatus({
        online: true,
        players: { online: 45, max: 100 }
      });
    } finally {
      setLoading(false);
    }
  };

  const copyServerIP = async () => {
    try {
      await navigator.clipboard.writeText('epicmine.fun');
      // Add notification here if needed
    } catch (error) {
      console.error('Nusxalashda xatolik:', error);
    }
  };

  const serverModes = [
    {
      id: 'anarxiya',
      title: 'Anarxiya',
      description: 'Qoidasiz survival rejim - har kim o\'zi uchun kurashadi',
      features: [
        'PvP zonasi',
        'Raid imkoniyati',
        'Tez resurs yig\'ish',
        'Clan tizimi',
        'Ekonomika'
      ],
      status: 'active',
      players: '23/50',
      icon: 'A'
    },
    {
      id: 'boxpvp',
      title: 'BoxPVP',
      description: 'Tez-tez jang va strategik o\'yin rejimi',
      features: [
        'Tezkor janglar',
        'Kit tizimi',
        'Reyting tizimi',
        'Turnirlar',
        'Mukofotlar'
      ],
      status: 'active',
      players: '15/30',
      icon: 'B'
    },
    {
      id: 'battle-royale',
      title: 'Battle Royale',
      description: 'Oxirgi omon qolgan g\'olib bo\'ladi',
      features: [
        'Katta xarita',
        '100 o\'yinchi',
        'Shrinking zone',
        'Loot tizimi',
        'Squad rejimi'
      ],
      status: 'coming-soon',
      players: 'Tez orada',
      icon: 'BR'
    }
  ];

  const features = [
    {
      title: 'Kechikishsiz O\'yin',
      description: 'Yuqori unumdorlik va barqaror server',
      icon: (
        <svg fill="currentColor" viewBox="0 0 20 20">
          <path d="M13 8V5a3 3 0 00-6 0v3H5a1 1 0 00-1 1v8a1 1 0 001 1h10a1 1 0 001-1V9a1 1 0 00-1-1h-2zM9 5a1 1 0 112 0v3H9V5z" />
        </svg>
      )
    },
    {
      title: 'Xavfsiz Muhit',
      description: 'Anti-cheat va professional moderatorlar',
      icon: (
        <svg fill="currentColor" viewBox="0 0 20 20">
          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: 'Kunlik Mukofotlar',
      description: 'Har kuni bonuslar va sovrinlar',
      icon: (
        <svg fill="currentColor" viewBox="0 0 20 20">
          <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg>
      )
    },
    {
      title: 'Faol Hamjamiyat',
      description: 'O\'zbek tilida qo\'llab-quvvatlash',
      icon: (
        <svg fill="currentColor" viewBox="0 0 20 20">
          <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
        </svg>
      )
    }
  ];

  const stats = [
    { number: '500+', label: 'Ro\'yxatdan o\'tgan o\'yinchilar' },
    { number: '24/7', label: 'Server ishlash vaqti' },
    { number: '99.9%', label: 'Uptime kafolati' },
    { number: '1.20.x', label: 'Minecraft versiyasi' }
  ];

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-content">
          <div className="loading-spinner"></div>
          <p className="loading-text">Yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="hero-overlay"></div>
          <img 
            src="https://wallpaperaccess.com/full/2647114.jpg" 
            alt="Minecraft Background"
            className="hero-bg-image"
          />
        </div>

        <div className="hero-content">
          <div className="hero-logo-container">
            <div className="hero-logo-icon">E</div>
          </div>
          
          <h1 className="hero-title">EPICMINE.FUN</h1>
          
          <p className="hero-subtitle">
            O'zbekistondagi eng kuchli va professional Minecraft serveri
          </p>

          {/* Server Info Card */}
          <div className="server-info-card">
            <div className="server-info-content">
              <div className="server-ip-section">
                <span className="ip-label">Server IP:</span>
                <div className="ip-container">
                  <span className="ip-value">epicmine.fun</span>
                  <button 
                    onClick={copyServerIP}
                    className="ip-copy-button"
                    title="IP manzilni nusxalash"
                  >
                    <svg className="ip-copy-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </button>
                </div>
              </div>
              
              <div className="server-status-section">
                <div className="server-status-indicator">
                  <div className={`server-status-dot ${serverStatus?.online ? 'online' : 'offline'}`}></div>
                  <span className="server-status-text">
                    {serverStatus?.online ? 'Server faol' : 'Server faol emas'}
                  </span>
                </div>
                <div className="server-players-info">
                  <svg className="server-players-icon" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                  </svg>
                  <span className="server-players-count">
                    {serverStatus?.players?.online || 0}/{serverStatus?.players?.max || 100}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="hero-actions">
            <button className="play-button">
              <svg className="play-button-icon" fill="currentColor" viewBox="0 0 20 20">
                <path d="M8 5v10l8-5-8-5z" />
              </svg>
              Hoziroq O'ynash
            </button>
            <Link to="/rules" className="info-button">
              Qoidalarni O'qish
            </Link>
          </div>
        </div>
      </section>

      {/* Server Modes Section */}
      <section className="server-modes-section">
        <div className="server-modes-container">
          <div className="server-modes-header">
            <h2 className="server-modes-title">O'yin Rejimlari</h2>
            <p className="server-modes-subtitle">
              Har xil o'yin uslublariga mos keladigan rejimlarni tanlang
            </p>
          </div>
          
          <div className="server-modes-grid">
            {serverModes.map((mode) => (
              <div key={mode.id} className={`server-mode-card ${mode.status === 'coming-soon' ? 'coming-soon' : ''}`}>
                <div className="server-mode-icon">{mode.icon}</div>
                <h3 className="server-mode-title">{mode.title}</h3>
                <p className="server-mode-description">{mode.description}</p>
                
                <div className={`server-mode-status ${mode.status}`}>
                  {mode.status === 'active' ? 'Faol' : 'Qo\'shilishi kutilmoqda'}
                </div>
                
                <ul className="server-mode-features">
                  {mode.features.map((feature, index) => (
                    <li key={index} className="server-mode-feature">
                      <span className="feature-check">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <div style={{ marginBottom: '1rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                  O'yinchilar: {mode.players}
                </div>
                
                <button 
                  className="server-mode-button" 
                  disabled={mode.status === 'coming-soon'}
                >
                  {mode.status === 'active' ? 'O\'ynash' : 'Tez orada'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-container">
          <div className="features-header">
            <h2 className="features-title">Nega EPICMINE.FUN?</h2>
            <p className="features-subtitle">O'zbekistondagi eng yaxshi Minecraft server tajribasi</p>
          </div>
          
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">
                  {feature.icon}
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="stats-section">
        <div className="stats-container">
          <div className="stats-header">
            <h2 className="stats-title">Server Statistikalari</h2>
          </div>
          
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-container">
          <h2 className="cta-title">O'ynashga Tayyormisiz?</h2>
          <p className="cta-description">
            Bizning hamjamiyatga qo'shiling va eng yaxshi Minecraft tajribasini boshdan kechiring!
          </p>
          <div className="cta-actions">
            <Link to="/register" className="cta-primary-button">
              Hoziroq Qo'shilish
            </Link>
            <Link to="/donate" className="cta-secondary-button">
              Serverni Qo'llab-quvvatlash
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
