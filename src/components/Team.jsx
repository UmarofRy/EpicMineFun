import React from 'react';

const Team = () => {
  const teamMembers = [
    {
      id: 1,
      nickname: "EpicAdmin",
      role: "Owner",
      roleColor: "text-red-400",
      avatar: "https://crafatar.com/avatars/EpicAdmin?size=128&overlay",
      telegram: "@epicadmin",
      description: "Server owner va asoschi. Barcha muhim qarorlar qabul qiladi.",
      joinDate: "2024-01-01",
      achievements: ["Server yaratuvchisi", "10+ yillik Minecraft tajriba", "Java developer"]
    },
    {
      id: 2,
      nickname: "ModeratorUz",
      role: "Admin",
      roleColor: "text-orange-400",
      avatar: "https://crafatar.com/avatars/ModeratorUz?size=128&overlay",
      telegram: "@moderatoruz",
      description: "Server admin, o'yinchilar bilan ishlaydi va qoidalarni nazorat qiladi.",
      joinDate: "2024-01-05",
      achievements: ["1000+ ban/unban", "Community manager", "Event organizer"]
    },
    {
      id: 3,
      nickname: "HelperPro",
      role: "Moderator",
      roleColor: "text-blue-400",
      avatar: "https://crafatar.com/avatars/HelperPro?size=128&overlay",
      telegram: "@helperpro",
      description: "Yangi o'yinchilarga yordam beradi va serverda tartibni saqlaydi.",
      joinDate: "2024-01-10",
      achievements: ["500+ yordam", "Chat moderator", "Bug reporter"]
    },
    {
      id: 4,
      nickname: "BuildMaster",
      role: "Builder",
      roleColor: "text-green-400",
      avatar: "https://crafatar.com/avatars/BuildMaster?size=128&overlay",
      telegram: "@buildmaster",
      description: "Server spawn va maxsus binolarini quradi.",
      joinDate: "2024-01-15",
      achievements: ["Spawn builder", "Creative expert", "Redstone engineer"]
    },
    {
      id: 5,
      nickname: "DevCoder",
      role: "Developer",
      roleColor: "text-purple-400",
      avatar: "https://crafatar.com/avatars/DevCoder?size=128&overlay",
      telegram: "@devcoder",
      description: "Plugin developer va server texnik qismini boshqaradi.",
      joinDate: "2024-01-20",
      achievements: ["Custom plugin developer", "Server optimization", "Database admin"]
    },
    {
      id: 6,
      nickname: "EventManager",
      role: "Event Host",
      roleColor: "text-yellow-400",
      avatar: "https://crafatar.com/avatars/EventManager?size=128&overlay",
      telegram: "@eventmanager",
      description: "Server tadbirlarini tashkil qiladi va o'yinchilar bilan o'ynaydi.",
      joinDate: "2024-01-25",
      achievements: ["50+ event", "Community builder", "Prize distributor"]
    }
  ];

  const getRoleIcon = (role) => {
    switch (role) {
      case 'Owner': return '👑';
      case 'Admin': return '⚔️';
      case 'Moderator': return '🛡️';
      case 'Builder': return '🏗️';
      case 'Developer': return '💻';
      case 'Event Host': return '🎪';
      default: return '👤';
    }
  };

  const getTimeOnServer = (joinDate) => {
    const now = new Date();
    const joined = new Date(joinDate);
    const diffInDays = Math.floor((now - joined) / (1000 * 60 * 60 * 24));
    
    if (diffInDays < 30) return `${diffInDays} kun`;
    if (diffInDays < 365) return `${Math.floor(diffInDays / 30)} oy`;
    return `${Math.floor(diffInDays / 365)} yil`;
  };

  return (
    <div className="min-h-screen bg-epic-dark py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 minecraft-text">
            Jamoa A'zolari
          </h1>
          <p className="text-xl text-gray-400 mb-8">
            EPICMINE.FUN serverini boshqaradigan professional jamoa
          </p>
          <div className="bg-epic-yellow/10 border border-epic-yellow rounded-xl p-6 inline-block">
            <p className="text-epic-yellow font-semibold">
              🤝 Bizning jamoamiz 24/7 sizga xizmat qiladi!
            </p>
          </div>
        </div>

        {/* Team Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-epic-gray rounded-xl p-6 border border-epic-gray-light text-center">
            <div className="text-3xl font-bold text-epic-yellow mb-2">{teamMembers.length}</div>
            <div className="text-gray-400">Jamoa a'zolari</div>
          </div>
          <div className="bg-epic-gray rounded-xl p-6 border border-epic-gray-light text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">24/7</div>
            <div className="text-gray-400">Qo'llab-quvvatlash</div>
          </div>
          <div className="bg-epic-gray rounded-xl p-6 border border-epic-gray-light text-center">
            <div className="text-3xl font-bold text-blue-400 mb-2">100+</div>
            <div className="text-gray-400">Yechilgan muammolar</div>
          </div>
          <div className="bg-epic-gray rounded-xl p-6 border border-epic-gray-light text-center">
            <div className="text-3xl font-bold text-purple-400 mb-2">5+</div>
            <div className="text-gray-400">Yillik tajriba</div>
          </div>
        </div>

        {/* Team Members */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <div key={member.id} className="bg-epic-gray rounded-2xl p-8 border border-epic-gray-light card-hover">
              <div className="text-center mb-6">
                {/* Avatar */}
                <div className="relative inline-block mb-4">
                  <img
                    src={member.avatar}
                    alt={member.nickname}
                    className="w-24 h-24 rounded-2xl border-4 border-epic-yellow/50"
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api/?name=${member.nickname}&background=FFD700&color=0D1117&size=128`;
                    }}
                  />
                  <div className="absolute -top-1 -right-1 text-2xl">
                    {getRoleIcon(member.role)}
                  </div>
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-green-500 border-2 border-epic-gray rounded-full"></div>
                </div>

                {/* Name and Role */}
                <h3 className="text-xl font-bold text-white mb-1">{member.nickname}</h3>
                <p className={`text-lg font-semibold mb-2 ${member.roleColor}`}>
                  {member.role}
                </p>
                <p className="text-sm text-gray-400 mb-4">
                  Jamoada: {getTimeOnServer(member.joinDate)}
                </p>
              </div>

              {/* Description */}
              <p className="text-gray-300 text-sm leading-relaxed mb-6 text-center">
                {member.description}
              </p>

              {/* Achievements */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-epic-yellow mb-3">Yutuqlari:</h4>
                <div className="space-y-2">
                  {member.achievements.map((achievement, index) => (
                    <div key={index} className="flex items-center text-xs">
                      <span className="text-epic-yellow mr-2">⭐</span>
                      <span className="text-gray-300">{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact */}
              <div className="text-center">
                <a 
                  href={`https://t.me/${member.telegram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-all duration-200"
                >
                  <span className="mr-2">📱</span>
                  {member.telegram}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Join Team Section */}
        <div className="bg-epic-gray rounded-2xl p-8 border border-epic-gray-light mt-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              <span className="mr-3">🚀</span>
              Jamoaga qo'shilmoqchimisiz?
            </h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Agar sizda Minecraft bo'yicha tajriba bor va serverimizni rivojlantirishga yordam 
              bermoqchi bo'lsangiz, biz bilan bog'laning!
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-epic-darker rounded-lg p-4">
                <div className="text-2xl mb-2">👨‍💼</div>
                <h3 className="font-semibold text-white mb-1">Moderator</h3>
                <p className="text-xs text-gray-400">Chat va o'yinchilarni nazorat qilish</p>
              </div>
              <div className="bg-epic-darker rounded-lg p-4">
                <div className="text-2xl mb-2">🏗️</div>
                <h3 className="font-semibold text-white mb-1">Builder</h3>
                <p className="text-xs text-gray-400">Server uchun qurilishlar</p>
              </div>
              <div className="bg-epic-darker rounded-lg p-4">
                <div className="text-2xl mb-2">💻</div>
                <h3 className="font-semibold text-white mb-1">Developer</h3>
                <p className="text-xs text-gray-400">Plugin development</p>
              </div>
              <div className="bg-epic-darker rounded-lg p-4">
                <div className="text-2xl mb-2">🎪</div>
                <h3 className="font-semibold text-white mb-1">Event Host</h3>
                <p className="text-xs text-gray-400">Tadbirlar tashkil qilish</p>
              </div>
            </div>

            <div className="bg-epic-yellow/10 border border-epic-yellow rounded-lg p-6 mb-6">
              <h3 className="text-lg font-bold text-epic-yellow mb-2">Talablar:</h3>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>• 16+ yosh</li>
                <li>• Minecraft bo'yicha kamida 2 yillik tajriba</li>
                <li>• O'zbek yoki Rus tillarini bilish</li>
                <li>• Haftada kamida 10 soat faol bo'lish</li>
                <li>• Jamoaviy ishlash ko'nikmasi</li>
              </ul>
            </div>

            <a 
              href="https://t.me/EpicMineChannel"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 bg-epic-yellow text-epic-darker rounded-lg font-semibold hover:bg-epic-yellow-light transition-all duration-200"
            >
              📱 Ariza yuborish
            </a>
          </div>
        </div>

        {/* Contact Team */}
        <div className="text-center mt-12">
          <div className="bg-epic-gray rounded-xl p-8 border border-epic-gray-light">
            <h3 className="text-2xl font-bold text-white mb-4">Jamoa bilan bog'lanish</h3>
            <p className="text-gray-400 mb-6">
              Savollaringiz yoki takliflaringiz bo'lsa, biz bilan bog'laning
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://t.me/EpicMineChannel"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-all duration-200"
              >
                📱 Telegram kanal
              </a>
              <a 
                href="/contact"
                className="px-6 py-3 border border-epic-yellow text-epic-yellow rounded-lg font-medium hover:bg-epic-yellow hover:text-epic-darker transition-all duration-200"
              >
                📞 Aloqa sahifasi
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Team;
