import React, { useState, useEffect } from 'react';
import '../styles/Players.css';

const Players = () => {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [serverStatus, setServerStatus] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [filterBy, setFilterBy] = useState('all');

  useEffect(() => {
    fetchPlayers();
    fetchServerStatus();
    
    // Auto-refresh every 30 seconds
    const interval = setInterval(() => {
      fetchPlayers();
      fetchServerStatus();
    }, 30000);
    
    return () => clearInterval(interval);
  }, []);

  const fetchServerStatus = async () => {
    try {
      const response = await fetch('https://api.mcsrvstat.us/3/epicmine.fun:2223');
      const data = await response.json();
      setServerStatus(data);
    } catch (error) {
      console.error('Error fetching server status:', error);
    }
  };

  const fetchPlayers = async () => {
    try {
      // Mock data - replace with real API
      const mockPlayers = [
        {
          uuid: '853c80ef-3c37-49fd-aa49-938b674adae6',
          username: 'PlayerOne',
          rank: 'Owner',
          level: 45,
          playtime: '123h 45m',
          lastSeen: new Date(),
          isOnline: true,
          world: 'world',
          health: 20,
          location: { x: 156, y: 64, z: -234 }
        },
        {
          uuid: '069a79f4-44e9-4726-a5be-fca90e38aaf5',
          username: 'GamerPro',
          rank: 'Admin',
          level: 38,
          playtime: '89h 12m',
          lastSeen: new Date(Date.now() - 5 * 60 * 1000),
          isOnline: true,
          world: 'world_nether',
          health: 15,
          location: { x: -89, y: 64, z: 445 }
        },
        {
          uuid: '61699b2e-d327-4a01-9f1e-0ea8c3f06bc6',
          username: 'EpicMiner',
          rank: 'VIP',
          level: 22,
          playtime: '56h 33m',
          lastSeen: new Date(Date.now() - 15 * 60 * 1000),
          isOnline: true,
          world: 'world',
          health: 18,
          location: { x: 334, y: 12, z: -123 }
        },
        {
          uuid: '550e8400-e29b-41d4-a716-446655440000',
          username: 'BuilderKing',
          rank: 'Builder',
          level: 67,
          playtime: '234h 56m',
          lastSeen: new Date(Date.now() - 2 * 60 * 60 * 1000),
          isOnline: false,
          world: null,
          health: null,
          location: null
        },
        {
          uuid: '6ba7b810-9dad-11d1-80b4-00c04fd430c8',
          username: 'PvPMaster',
          rank: 'Warrior',
          level: 55,
          playtime: '178h 23m',
          lastSeen: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
          isOnline: false,
          world: null,
          health: null,
          location: null
        }
      ];
      
      setPlayers(mockPlayers);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching players:', error);
      setLoading(false);
    }
  };

  const getPlayerSkinUrl = (uuid, size = 64) => {
    return `https://crafatar.com/avatars/${uuid}?size=${size}&overlay`;
  };

  const getPlayerHeadUrl = (uuid, size = 32) => {
    return `https://crafatar.com/avatars/${uuid}?size=${size}&helm`;
  };

  const getRankColor = (rank) => {
    const colors = {
      'Owner': '#FF5555',
      'Admin': '#FF8C00',
      'Moderator': '#00FF00',
      'Helper': '#55FF55',
      'VIP': '#FFD700',
      'Builder': '#00BFFF',
      'Warrior': '#FF69B4',
      'Player': '#FFFFFF'
    };
    return colors[rank] || colors['Player'];
  };

  const getRankBadge = (rank) => {
    const badges = {
      'Owner': '👑',
      'Admin': '⚡',
      'Moderator': '🛡️',
      'Helper': '🤝',
      'VIP': '💎',
      'Builder': '🏗️',
      'Warrior': '⚔️',
      'Player': '👤'
    };
    return badges[rank] || badges['Player'];
  };

  const getWorldName = (world) => {
    const worldNames = {
      'world': 'Overworld',
      'world_nether': 'Nether',
      'world_the_end': 'The End'
    };
    return worldNames[world] || world;
  };

  const getTimeAgo = (date) => {
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Hozir';
    if (minutes < 60) return `${minutes} daqiqa oldin`;
    if (hours < 24) return `${hours} soat oldin`;
    return `${days} kun oldin`;
  };

  const filteredPlayers = players
    .filter(player => {
      const matchesSearch = player.username.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filterBy === 'all' || 
        (filterBy === 'online' && player.isOnline) ||
        (filterBy === 'offline' && !player.isOnline) ||
        (filterBy === 'staff' && ['Owner', 'Admin', 'Moderator', 'Helper'].includes(player.rank));
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.username.localeCompare(b.username);
        case 'rank':
          return a.rank.localeCompare(b.rank);
        case 'level':
          return b.level - a.level;
        case 'playtime':
          const aHours = parseInt(a.playtime.split('h')[0]);
          const bHours = parseInt(b.playtime.split('h')[0]);
          return bHours - aHours;
        case 'status':
          return b.isOnline - a.isOnline;
        default:
          return 0;
      }
    });

  const onlinePlayers = players.filter(p => p.isOnline);
  const offlinePlayers = players.filter(p => !p.isOnline);

  if (loading) {
    return (
      <div className="players-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>O'yinchilar ma'lumotlari yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="players-container">
      {/* Header */}
      <div className="players-header">
        <div className="header-content">
          <div className="header-main">
            <h1 className="page-title">
              <span className="title-icon">👥</span>
              Onlayn O'yinchilar
            </h1>
            <p className="page-subtitle">
              Server bo'ylab o'yinchilar ro'yxati va statistikalari
            </p>
          </div>
          
          <div className="server-status-card">
            <div className="status-indicator">
              <div className={`status-dot ${serverStatus?.online ? 'online' : 'offline'}`}></div>
              <span className="status-text">
                {serverStatus?.online ? 'Server online' : 'Server offline'}
              </span>
            </div>
            <div className="players-count">
              <span className="count-number">{onlinePlayers.length}</span>
              <span className="count-label">/ {serverStatus?.players?.max || 100}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-section">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon online">🟢</div>
            <div className="stat-content">
              <div className="stat-number">{onlinePlayers.length}</div>
              <div className="stat-label">Onlayn</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon offline">🔴</div>
            <div className="stat-content">
              <div className="stat-number">{offlinePlayers.length}</div>
              <div className="stat-label">Oflayn</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon total">👥</div>
            <div className="stat-content">
              <div className="stat-number">{players.length}</div>
              <div className="stat-label">Jami</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon capacity">🏠</div>
            <div className="stat-content">
              <div className="stat-number">{serverStatus?.players?.max || 100}</div>
              <div className="stat-label">Maksimal</div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="controls-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="O'yinchi nomini qidiring..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <span className="search-icon">🔍</span>
        </div>
        
        <div className="filter-controls">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select"
          >
            <option value="name">Nom bo'yicha</option>
            <option value="rank">Rank bo'yicha</option>
            <option value="level">Level bo'yicha</option>
            <option value="playtime">O'yin vaqti bo'yicha</option>
            <option value="status">Status bo'yicha</option>
          </select>
          
          <select
            value={filterBy}
            onChange={(e) => setFilterBy(e.target.value)}
            className="filter-select"
          >
            <option value="all">Barchasi</option>
            <option value="online">Onlayn</option>
            <option value="offline">Oflayn</option>
            <option value="staff">Xodimlar</option>
          </select>
        </div>
      </div>

      {/* Players Grid */}
      <div className="players-grid">
        {filteredPlayers.map((player) => (
          <div key={player.uuid} className={`player-card ${player.isOnline ? 'online' : 'offline'}`}>
            <div className="player-header">
              <div className="player-avatar">
                <img
                  src={getPlayerSkinUrl(player.uuid, 64)}
                  alt={player.username}
                  className="avatar-img"
                  onError={(e) => {
                    e.target.src = '/images/default-skin.png';
                  }}
                />
                <div className={`status-badge ${player.isOnline ? 'online' : 'offline'}`}>
                  {player.isOnline ? '🟢' : '🔴'}
                </div>
              </div>
              
              <div className="player-info">
                <div className="player-name-section">
                  <h3 className="player-name">{player.username}</h3>
                  <div 
                    className="player-rank"
                    style={{ backgroundColor: getRankColor(player.rank) }}
                  >
                    <span className="rank-badge">{getRankBadge(player.rank)}</span>
                    {player.rank}
                  </div>
                </div>
                
                <div className="player-level">
                  <span className="level-icon">⭐</span>
                  Level {player.level}
                </div>
              </div>
            </div>

            <div className="player-stats">
              <div className="stat-row">
                <span className="stat-label">
                  <span className="stat-icon">⏰</span>
                  O'yin vaqti:
                </span>
                <span className="stat-value">{player.playtime}</span>
              </div>
              
              <div className="stat-row">
                <span className="stat-label">
                  <span className="stat-icon">🕐</span>
                  Oxirgi kirish:
                </span>
                <span className="stat-value">{getTimeAgo(player.lastSeen)}</span>
              </div>
              
              {player.isOnline && player.world && (
                <>
                  <div className="stat-row">
                    <span className="stat-label">
                      <span className="stat-icon">🌍</span>
                      Dunyo:
                    </span>
                    <span className="stat-value">{getWorldName(player.world)}</span>
                  </div>
                  
                  <div className="stat-row">
                    <span className="stat-label">
                      <span className="stat-icon">❤️</span>
                      Sog'liq:
                    </span>
                    <span className="stat-value">
                      <div className="health-bar">
                        <div 
                          className="health-fill"
                          style={{ width: `${(player.health / 20) * 100}%` }}
                        ></div>
                        <span className="health-text">{player.health}/20</span>
                      </div>
                    </span>
                  </div>
                  
                  <div className="stat-row">
                    <span className="stat-label">
                      <span className="stat-icon">📍</span>
                      Joylashuv:
                    </span>
                    <span className="stat-value location">
                      X: {player.location.x}, Y: {player.location.y}, Z: {player.location.z}
                    </span>
                  </div>
                </>
              )}
            </div>

            <div className="player-actions">
              <button className="action-btn profile-btn">
                <span className="btn-icon">👤</span>
                Profil
              </button>
              <button className="action-btn message-btn">
                <span className="btn-icon">💬</span>
                Xabar
              </button>
              {player.isOnline && (
                <button className="action-btn teleport-btn">
                  <span className="btn-icon">🌀</span>
                  Teleport
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredPlayers.length === 0 && (
        <div className="no-players">
          <div className="no-players-icon">😕</div>
          <h3 className="no-players-title">Hech qanday o'yinchi topilmadi</h3>
          <p className="no-players-text">
            Qidiruv parametrlaringizni o'zgartiring yoki keyinroq qarab ko'ring.
          </p>
        </div>
      )}

      {/* Auto-refresh indicator */}
      <div className="auto-refresh">
        <span className="refresh-icon">🔄</span>
        <span className="refresh-text">Har 30 soniyada yangilanadi</span>
      </div>
    </div>
  );
};

export default Players;
