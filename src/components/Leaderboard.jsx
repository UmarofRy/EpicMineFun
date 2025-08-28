import React, { useState, useEffect } from 'react';

const Leaderboard = () => {
  const [activeCategory, setActiveCategory] = useState('kills');
  const [loading, setLoading] = useState(true);
  const [leaderboards, setLeaderboards] = useState({});

  // Mock leaderboard data - in real app this would come from server API
  const mockData = {
    kills: [
      { rank: 1, player: "PvPKing", value: 1247, avatar: "https://crafatar.com/avatars/PvPKing?size=64&overlay" },
      { rank: 2, player: "WarriorUz", value: 1156, avatar: "https://crafatar.com/avatars/WarriorUz?size=64&overlay" },
      { rank: 3, player: "SwordMaster", value: 987, avatar: "https://crafatar.com/avatars/SwordMaster?size=64&overlay" },
      { rank: 4, player: "FightClub", value: 856, avatar: "https://crafatar.com/avatars/FightClub?size=64&overlay" },
      { rank: 5, player: "CombatPro", value: 743, avatar: "https://crafatar.com/avatars/CombatPro?size=64&overlay" },
      { rank: 6, player: "BattleAxe", value: 692, avatar: "https://crafatar.com/avatars/BattleAxe?size=64&overlay" },
      { rank: 7, player: "SlayerUz", value: 634, avatar: "https://crafatar.com/avatars/SlayerUz?size=64&overlay" },
      { rank: 8, player: "DeathBlow", value: 578, avatar: "https://crafatar.com/avatars/DeathBlow?size=64&overlay" },
      { rank: 9, player: "VictoryLord", value: 523, avatar: "https://crafatar.com/avatars/VictoryLord?size=64&overlay" },
      { rank: 10, player: "ChampionX", value: 487, avatar: "https://crafatar.com/avatars/ChampionX?size=64&overlay" }
    ],
    playtime: [
      { rank: 1, player: "NoLifeGamer", value: "1,247h", avatar: "https://crafatar.com/avatars/NoLifeGamer?size=64&overlay" },
      { rank: 2, player: "AlwaysOnline", value: "1,156h", avatar: "https://crafatar.com/avatars/AlwaysOnline?size=64&overlay" },
      { rank: 3, player: "TimeSpender", value: "987h", avatar: "https://crafatar.com/avatars/TimeSpender?size=64&overlay" },
      { rank: 4, player: "GrindMaster", value: "856h", avatar: "https://crafatar.com/avatars/GrindMaster?size=64&overlay" },
      { rank: 5, player: "PlayAllDay", value: "743h", avatar: "https://crafatar.com/avatars/PlayAllDay?size=64&overlay" },
      { rank: 6, player: "AddictedUz", value: "692h", avatar: "https://crafatar.com/avatars/AddictedUz?size=64&overlay" },
      { rank: 7, player: "NeverStop", value: "634h", avatar: "https://crafatar.com/avatars/NeverStop?size=64&overlay" },
      { rank: 8, player: "LongPlayer", value: "578h", avatar: "https://crafatar.com/avatars/LongPlayer?size=64&overlay" },
      { rank: 9, player: "TimeLord", value: "523h", avatar: "https://crafatar.com/avatars/TimeLord?size=64&overlay" },
      { rank: 10, player: "ClockWatcher", value: "487h", avatar: "https://crafatar.com/avatars/ClockWatcher?size=64&overlay" }
    ],
    coins: [
      { rank: 1, player: "RichPlayer", value: "156,743", avatar: "https://crafatar.com/avatars/RichPlayer?size=64&overlay" },
      { rank: 2, player: "MoneyMaker", value: "134,567", avatar: "https://crafatar.com/avatars/MoneyMaker?size=64&overlay" },
      { rank: 3, player: "CoinCollector", value: "98,432", avatar: "https://crafatar.com/avatars/CoinCollector?size=64&overlay" },
      { rank: 4, player: "WealthyUz", value: "87,654", avatar: "https://crafatar.com/avatars/WealthyUz?size=64&overlay" },
      { rank: 5, player: "GoldDigger", value: "76,543", avatar: "https://crafatar.com/avatars/GoldDigger?size=64&overlay" },
      { rank: 6, player: "Millionaire", value: "65,432", avatar: "https://crafatar.com/avatars/Millionaire?size=64&overlay" },
      { rank: 7, player: "CashKing", value: "54,321", avatar: "https://crafatar.com/avatars/CashKing?size=64&overlay" },
      { rank: 8, player: "MoneyBags", value: "43,210", avatar: "https://crafatar.com/avatars/MoneyBags?size=64&overlay" },
      { rank: 9, player: "Banker", value: "32,109", avatar: "https://crafatar.com/avatars/Banker?size=64&overlay" },
      { rank: 10, player: "Investor", value: "21,098", avatar: "https://crafatar.com/avatars/Investor?size=64&overlay" }
    ],
    levels: [
      { rank: 1, player: "MaxLevel", value: 87, avatar: "https://crafatar.com/avatars/MaxLevel?size=64&overlay" },
      { rank: 2, player: "XpFarmer", value: 84, avatar: "https://crafatar.com/avatars/XpFarmer?size=64&overlay" },
      { rank: 3, player: "LevelUp", value: 79, avatar: "https://crafatar.com/avatars/LevelUp?size=64&overlay" },
      { rank: 4, player: "ExperienceKing", value: 76, avatar: "https://crafatar.com/avatars/ExperienceKing?size=64&overlay" },
      { rank: 5, player: "SkillMaster", value: 73, avatar: "https://crafatar.com/avatars/SkillMaster?size=64&overlay" },
      { rank: 6, player: "GrindLord", value: 69, avatar: "https://crafatar.com/avatars/GrindLord?size=64&overlay" },
      { rank: 7, player: "PowerPlayer", value: 65, avatar: "https://crafatar.com/avatars/PowerPlayer?size=64&overlay" },
      { rank: 8, player: "LevelMaster", value: 62, avatar: "https://crafatar.com/avatars/LevelMaster?size=64&overlay" },
      { rank: 9, player: "XpGainer", value: 58, avatar: "https://crafatar.com/avatars/XpGainer?size=64&overlay" },
      { rank: 10, player: "ProgressPro", value: 54, avatar: "https://crafatar.com/avatars/ProgressPro?size=64&overlay" }
    ]
  };

  const categories = [
    { id: 'kills', name: 'PvP o\'ldirishlar', icon: '⚔️', color: 'text-red-400' },
    { id: 'playtime', name: 'O\'yin vaqti', icon: '⏰', color: 'text-blue-400' },
    { id: 'coins', name: 'Tangalar', icon: '🪙', color: 'text-yellow-400' },
    { id: 'levels', name: 'Darajalar', icon: '⭐', color: 'text-purple-400' }
  ];

  useEffect(() => {
    // Simulate API call
    setLoading(true);
    setTimeout(() => {
      setLeaderboards(mockData);
      setLoading(false);
    }, 1000);
  }, []);

  const getRankColor = (rank) => {
    switch (rank) {
      case 1: return 'text-yellow-400 bg-yellow-400/10';
      case 2: return 'text-gray-300 bg-gray-300/10';
      case 3: return 'text-orange-400 bg-orange-400/10';
      default: return 'text-epic-yellow bg-epic-yellow/10';
    }
  };

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return '🏅';
    }
  };

  const formatValue = (value, category) => {
    if (category === 'playtime') return value;
    if (category === 'coins') return `${value} tangalar`;
    if (category === 'levels') return `${value} daraja`;
    return value.toString();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-epic-dark flex items-center justify-center">
        <div className="text-center">
          <div className="loading-spinner mx-auto mb-4"></div>
          <p className="text-gray-400">Reyting jadvallar yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-epic-dark py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 minecraft-text">
            Reyting Jadvali
          </h1>
          <p className="text-xl text-gray-400 mb-8">
            EPICMINE.FUN serverining eng yaxshi o'yinchilari
          </p>
          <div className="bg-epic-yellow/10 border border-epic-yellow rounded-xl p-6 inline-block">
            <p className="text-epic-yellow font-semibold">
              🏆 Har hafta yangilanadi va g'oliblar mukofotlanadi!
            </p>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="bg-epic-gray rounded-xl p-2 border border-epic-gray-light mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
                  activeCategory === category.id
                    ? 'bg-epic-yellow text-epic-darker'
                    : 'text-gray-300 hover:bg-epic-gray-light hover:text-white'
                }`}
              >
                <span className="text-lg">{category.icon}</span>
                <span className="hidden sm:inline">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Top 3 Podium */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[2, 1, 3].map((position) => {
            const player = leaderboards[activeCategory]?.find(p => p.rank === position);
            if (!player) return null;

            return (
              <div
                key={position}
                className={`relative ${position === 1 ? 'md:order-2 md:scale-110' : position === 2 ? 'md:order-1' : 'md:order-3'}`}
              >
                <div className={`bg-epic-gray rounded-2xl p-6 border-2 ${
                  position === 1 ? 'border-yellow-400' : position === 2 ? 'border-gray-300' : 'border-orange-400'
                } text-center card-hover`}>
                  {/* Crown for first place */}
                  {position === 1 && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 text-4xl">
                      👑
                    </div>
                  )}

                  {/* Rank Badge */}
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-4 font-bold text-lg ${getRankColor(position)}`}>
                    {getRankIcon(position)}
                  </div>

                  {/* Avatar */}
                  <img
                    src={player.avatar}
                    alt={player.player}
                    className="w-20 h-20 rounded-2xl mx-auto mb-4 border-4 border-epic-yellow/50"
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api/?name=${player.player}&background=FFD700&color=0D1117&size=80`;
                    }}
                  />

                  {/* Player Info */}
                  <h3 className="text-xl font-bold text-white mb-2">{player.player}</h3>
                  <p className={`text-2xl font-bold mb-1 ${
                    position === 1 ? 'text-yellow-400' : position === 2 ? 'text-gray-300' : 'text-orange-400'
                  }`}>
                    {formatValue(player.value, activeCategory)}
                  </p>
                  <p className="text-sm text-gray-400">
                    {categories.find(c => c.id === activeCategory)?.name}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Full Leaderboard */}
        <div className="bg-epic-gray rounded-2xl border border-epic-gray-light overflow-hidden">
          <div className="p-6 border-b border-epic-gray-light">
            <h2 className="text-2xl font-bold text-white flex items-center">
              <span className="mr-3">{categories.find(c => c.id === activeCategory)?.icon}</span>
              {categories.find(c => c.id === activeCategory)?.name} - Top 10
            </h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-epic-darker">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                    Reyting
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                    O'yinchi
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-medium text-gray-400 uppercase tracking-wider">
                    Natija
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-epic-gray-light">
                {(leaderboards[activeCategory] || []).map((player) => (
                  <tr key={player.rank} className="hover:bg-epic-darker/50 transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <span className="text-2xl mr-3">{getRankIcon(player.rank)}</span>
                        <span className={`text-lg font-bold ${getRankColor(player.rank).split(' ')[0]}`}>
                          #{player.rank}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <img
                          src={player.avatar}
                          alt={player.player}
                          className="w-12 h-12 rounded-lg mr-4"
                          onError={(e) => {
                            e.target.src = `https://ui-avatars.com/api/?name=${player.player}&background=FFD700&color=0D1117&size=48`;
                          }}
                        />
                        <div>
                          <div className="text-lg font-medium text-white">{player.player}</div>
                          <div className="text-sm text-gray-400">O'yinchi</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="text-lg font-bold text-epic-yellow">
                        {formatValue(player.value, activeCategory)}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Competition Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          <div className="bg-epic-gray rounded-xl p-6 border border-epic-gray-light">
            <h3 className="text-xl font-bold text-white mb-4">
              <span className="mr-2">🏆</span>
              Haftalik mukofotlar
            </h3>
            <ul className="space-y-2 text-gray-300">
              <li>🥇 1-o'rin: 50,000 tanga + VIP rang</li>
              <li>🥈 2-o'rin: 30,000 tanga + Premium buyumlar</li>
              <li>🥉 3-o'rin: 20,000 tanga + Maxsus unvon</li>
              <li>🏅 4-10 o'rin: 10,000 tanga</li>
            </ul>
          </div>

          <div className="bg-epic-gray rounded-xl p-6 border border-epic-gray-light">
            <h3 className="text-xl font-bold text-white mb-4">
              <span className="mr-2">📊</span>
              Hisoblash qoidalari
            </h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>• Reyting har kuni soat 00:00 da yangilanadi</li>
              <li>• Faqat faol o'yinchilar hisoblanadi (7 kun ichida)</li>
              <li>• Cheat/hack ishlatganlar disqualifikatsiya qilinadi</li>
              <li>• Mukofotlar har yakshanba beriladi</li>
            </ul>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <div className="bg-epic-yellow/10 border border-epic-yellow rounded-xl p-8">
            <h3 className="text-2xl font-bold text-white mb-4">Reyting jadvalga kirmoqchimisiz?</h3>
            <p className="text-gray-400 mb-6">
              Serverga qo'shilib, eng yaxshi o'yinchilar qatoriga kiring!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="bg-epic-gray rounded-lg p-4">
                <p className="text-epic-yellow font-mono text-lg">epicmine.fun:2223</p>
                <p className="text-sm text-gray-400">Server IP manzili</p>
              </div>
              <a 
                href="/players"
                className="px-6 py-3 bg-epic-yellow text-epic-darker rounded-lg font-medium hover:bg-epic-yellow-light transition-all duration-200"
              >
                👥 Serverga kirish
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
